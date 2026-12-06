"""End-to-end gateway memory-isolation wiring: ``ignore_rules=False, skip_memory=True`` keeps
SOUL.md and workspace AGENTS.md while excluding MEMORY.md and USER.md."""
from types import SimpleNamespace

from agent.system_prompt import build_system_prompt_parts
from gateway.config import Platform
from gateway.run_turn_runner import TurnRunner
from gateway.session_policy import build_policy, policy_scope
from run_agent import AIAgent


class _FakeOpenAI:
    def __init__(self, **kw):
        self.api_key = kw.get('api_key', 'test')
        self.base_url = kw.get('base_url', 'http://127.0.0.1:9/v1')

    def close(self):
        pass


def test_build_fresh_agent_skip_memory_preserves_soul_and_workspace_agents_md(tmp_path, monkeypatch):
    """`_build_fresh_agent` + `build_system_prompt_parts`: `ignore_rules=False, skip_memory=True`
    keeps SOUL.md and workspace AGENTS.md while excluding MEMORY.md and USER.md (`_memory_store is None`)."""
    home = tmp_path / 'hermes_home'
    mem_dir = home / 'memories'
    mem_dir.mkdir(parents=True)
    (home / 'SOUL.md').write_text('SOUL_IDENTITY_SENTINEL_MARKER\n', encoding='utf-8')
    (mem_dir / 'MEMORY.md').write_text('PRIVATE_MEMORY_SENTINEL\n', encoding='utf-8')
    (mem_dir / 'USER.md').write_text('PRIVATE_USER_PROFILE_SENTINEL\n', encoding='utf-8')
    (home / 'config.yaml').write_text(
        'memory:\n  memory_enabled: true\n  user_profile_enabled: true\n',
        encoding='utf-8',
    )

    cwd = tmp_path / 'workspace'
    cwd.mkdir()
    (cwd / 'AGENTS.md').write_text('WORKSPACE_AGENTS_SENTINEL_MARKER\n', encoding='utf-8')

    monkeypatch.setenv('HERMES_HOME', str(home))
    monkeypatch.setattr('tools.schemas.get_tool_definitions', lambda **kw: [])
    monkeypatch.setattr('tools.schemas.check_toolset_requirements', dict)
    monkeypatch.setattr('agent.process_bootstrap.OpenAI', _FakeOpenAI)

    def build_for(skip_memory_flag: bool):
        policy = build_policy(
            {
                'cwd': str(cwd),
                'source': 'gui',
                'model': 'test-model',
                'provider': 'custom',
                'base_url': 'http://127.0.0.1:9/v1',
                'toolsets': [],
                'ignore_rules': False,
                'skip_memory': skip_memory_flag,
            },
            {'platform_toolsets': {'cli': []}},
        )
        monkeypatch.setattr('gateway.session_policy.policy_for_source', lambda _runner, _src: policy)
        turn = TurnRunner.__new__(TurnRunner)
        turn._runner = SimpleNamespace(
            _prefill_messages=None,
            _refresh_fallback_model=lambda: None,
            persistence=None,
            session_authority=SimpleNamespace(profile_id=str(home)),
        )
        source = SimpleNamespace(
            platform=Platform.LOCAL, chat_id='chat-1', user_id='u', user_id_alt=None,
            user_name=None, chat_name=None, chat_type='dm', thread_id=None,
        )
        turn._ctx = SimpleNamespace(
            source=source, session_key='k-1', session_id='s-1', user_config={},
            enabled_toolsets=[], disabled_toolsets=None, AIAgent=AIAgent,
        )
        turn_route = {
            'model': 'test-model',
            'runtime': {
                'api_key': 'local',
                'base_url': 'http://127.0.0.1:9/v1',
                'provider': 'openrouter',
                'api_mode': 'chat_completions',
            },
        }
        with policy_scope(policy, home=str(home)):
            assert turn._skip_memory() is skip_memory_flag
            agent = turn._build_fresh_agent(
                turn_route, 'desktop', None, 5, None, {}, skip_context_files=turn._skip_context_files('desktop'),
            )
            parts = build_system_prompt_parts(agent)
        blob = '\n'.join(str(v) for v in parts.values() if v)
        return agent, blob

    isolated_agent, isolated_prompt = build_for(True)
    assert isolated_agent._memory_store is None
    assert isolated_agent._memory_manager is None
    assert isolated_agent._memory_enabled is False
    assert isolated_agent._user_profile_enabled is False
    assert isolated_agent.load_soul_identity is True
    assert isolated_agent.skip_context_files is False
    assert 'SOUL_IDENTITY_SENTINEL_MARKER' in isolated_prompt
    assert 'WORKSPACE_AGENTS_SENTINEL_MARKER' in isolated_prompt
    assert 'PRIVATE_MEMORY_SENTINEL' not in isolated_prompt
    assert 'PRIVATE_USER_PROFILE_SENTINEL' not in isolated_prompt

    # Control: without skip_memory, the exact same setup injects both MEMORY.md and USER.md.
    normal_agent, normal_prompt = build_for(False)
    assert normal_agent._memory_store is not None
    assert 'PRIVATE_MEMORY_SENTINEL' in normal_prompt
    assert 'PRIVATE_USER_PROFILE_SENTINEL' in normal_prompt
