"""Local regression tests for terminal-toolset prompt gating (commit 52f5ea68db).

Upstream removed the broader prompt-prose test file in 9dc679a576; this file
retains only the local tests covering our coding_context / prompt_builder /
system_prompt terminal-gating patch.
"""

from pathlib import Path


class TestCodingBriefTodoGating:
    def _brief(self, valid_tool_names):
        from agent.coding_context import CODING_PROFILE, RuntimeMode

        mode = RuntimeMode(
            profile=CODING_PROFILE, surface="cli", cwd=Path.cwd(),
        )
        prefix, _ws, _tr = mode.system_prompt_parts(
            valid_tool_names=valid_tool_names
        )
        assert prefix, "coding profile must emit an operating brief"
        return prefix[0]

    def test_todo_kept_when_tool_available(self):
        brief = self._brief({"todo_list", "terminal", "read_file"})
        assert "todo_list" in brief

    def test_todo_dropped_when_tool_missing(self):
        brief = self._brief({"terminal", "read_file"})
        assert "todo_list" not in brief

    def test_unknown_toolset_keeps_full_brief(self):
        brief = self._brief(None)
        assert "todo_list" in brief

    def test_full_coding_toolset_is_byte_identical_to_unknown(self):
        full = self._brief({"todo_list", "terminal", "read_file", "write_file", "patch"})
        assert full == self._brief(None)
        assert "Use `terminal` for git" in full
        assert "Terminal state persists" in full

    def test_web_only_toolset_skips_coding_posture_entirely(self):
        from agent.coding_context import CODING_PROFILE, RuntimeMode

        mode = RuntimeMode(profile=CODING_PROFILE, surface="cli", cwd=Path.cwd())
        assert mode.system_prompt_parts(valid_tool_names={"web_search", "web_extract"}) == ([], [], [])

    def test_file_only_coding_toolset_drops_terminal_bullets(self):
        brief = self._brief({"read_file", "patch"})
        assert "coding agent" in brief
        assert "Use `terminal` for git" not in brief
        assert "Terminal state persists" not in brief


class TestTerminalPromptGating:
    """Sessions without `terminal` (-t web, --toolsets=) must not receive shell/terminal
    runtime hints, while sessions with `terminal` stay byte-identical."""

    def test_windows_shell_hint_gated_on_terminal_tool(self, monkeypatch):
        import agent.prompt_builder as _pb

        monkeypatch.setattr(_pb.sys, "platform", "win32")
        monkeypatch.setattr(_pb, "is_wsl", lambda: False)
        monkeypatch.setattr(_pb, "_windows_marketing_version", lambda: "11")
        monkeypatch.setattr(_pb, "_bot_screen_hint", lambda: "")
        monkeypatch.delenv("TERMINAL_ENV", raising=False)

        default_hints = _pb.build_environment_hints()
        full_hints = _pb.build_environment_hints({"terminal", "web_search"})
        assert full_hints == default_hints
        assert "Shell: on this Windows host" in full_hints

        for restricted in (set(), {"web_search", "web_extract"}):
            hints = _pb.build_environment_hints(restricted)
            assert "Shell: on this Windows host" not in hints
            assert "`terminal`" not in hints
            assert "Host: Windows (11)" in hints
            assert "Current working directory:" in hints

    def test_remote_backend_hint_gated_on_terminal_tool(self, monkeypatch):
        import agent.prompt_builder as _pb

        monkeypatch.setattr(_pb, "is_wsl", lambda: False)
        monkeypatch.setenv("TERMINAL_ENV", "docker")
        monkeypatch.setattr(_pb, "_probe_remote_backend", lambda _t: None)
        _pb._BACKEND_PROBE_CACHE.clear()

        assert "Terminal backend: docker" in _pb.build_environment_hints({"terminal"})
        restricted = _pb.build_environment_hints({"web_search"})
        assert "Terminal backend: docker" not in restricted
        assert "`terminal`" not in restricted

    def test_system_prompt_full_vs_web_only_vs_no_tools(self, monkeypatch, tmp_path):
        from types import SimpleNamespace
        from agent import environment_probe as env_probe
        import agent.prompt_builder as _pb
        from agent.system_prompt import build_system_prompt

        (tmp_path / "pyproject.toml").write_text("[project]\nname='demo'\n", encoding="utf-8")
        monkeypatch.setattr(_pb.sys, "platform", "win32")
        monkeypatch.setattr(_pb, "is_wsl", lambda: False)
        monkeypatch.setattr(_pb, "_windows_marketing_version", lambda: "11")
        monkeypatch.setattr(_pb, "_bot_screen_hint", lambda: "")
        monkeypatch.delenv("TERMINAL_ENV", raising=False)
        monkeypatch.setenv("TERMINAL_CWD", str(tmp_path))
        monkeypatch.setattr(env_probe, "get_environment_probe_line",
                            lambda: "Python toolchain: python3=3.14.9, pip→python3.11 (mismatch), uv=installed.")

        def _build(tools):
            agent = SimpleNamespace(
                load_soul_identity=False,
                skip_context_files=True,
                valid_tool_names=list(tools),
                _task_completion_guidance=True,
                _parallel_tool_call_guidance=True,
                _tool_use_enforcement="auto",
                _execution_guidance="auto",
                _environment_probe=True,
                _bot_mode_protocol=False,
                _kanban_worker_guidance="",
                _memory_store=None,
                _memory_manager=None,
                _memory_enabled=False,
                _user_profile_enabled=False,
                model="glm53-flash-uncensored-k4",
                provider="custom",
                platform="cli",
                pass_session_id=False,
                session_id="20261125_233000_test",
                _emit_diagnostic_status=lambda *a, **k: None,
            )
            return build_system_prompt(agent)

        full = _build(["terminal", "read_file", "write_file", "patch", "search_files", "web_search", "web_extract", "todo_list"])
        assert "Shell: on this Windows host" in full
        assert "Use `terminal` for git" in full
        assert "Terminal state persists" in full
        assert "Python toolchain:" in full

        web_only = _build(["web_extract", "web_search"])
        assert "# Tool-use enforcement" in web_only
        assert "Current working directory:" in web_only
        for phantom in (
            "Shell: on this Windows host",
            "`terminal`",
            "Use `terminal` for git",
            "Terminal state persists",
            "You are a coding agent",
            "Python toolchain:",
        ):
            assert phantom not in web_only

        no_tools = _build([])
        assert "Current working directory:" in no_tools
        for phantom in (
            "Shell: on this Windows host",
            "`terminal`",
            "Use `terminal` for git",
            "You are a coding agent",
            "Python toolchain:",
        ):
            assert phantom not in no_tools
