# External Skill Sources and Portability

Research checked 17 December 2026. A skill repository is executable instruction content: review its provenance and files before installation or use.

## Useful sources

- [Agent Skills specification](https://agentskills.io/specification) — open skill folder/`SKILL.md` format and optional resources; supports cross-agent portability when hosts implement the format.
- [OpenAI skills repository](https://github.com/openai/skills) — official examples and skill creation guidance; includes platform-specific examples that should not be copied into a portable skill without adaptation.
- [OpenAI skill creation documentation](https://developers.openai.com/plugins/build/skills) — structure for skills and plugins.
- [Anthropic skills repository](https://github.com/anthropics/skills) — official examples, including document production workflows; inspect licenses and dependencies before reuse.
- [Python Tutorial](https://docs.python.org/3/tutorial/) — official language tutorial.
- [Python Packaging User Guide](https://packaging.python.org/en/latest/) — current packaging and dependency guidance.
- [pytest documentation](https://docs.pytest.org/en/stable/) — testing framework reference.
- [PEP 8](https://peps.python.org/pep-0008/) — Python style conventions.

## Install and learn responsibly

Do not install every skill found online. There is no authoritative complete catalog, quality varies, and files may contain stale instructions, unsafe scripts, platform-specific commands, licensing restrictions, or prompt-injection text. Prefer official sources for host behavior, maintained primary sources for technical practice, and reputable specialist sources for discipline knowledge. Inspect the full skill, repository license, scripts, network behavior, dependencies, and supported platform before installation. Install only skills that match a recurring need. Keep a source URL, version/commit, date reviewed, and a short risk note.

A skill file can be syntactically portable while its tools are not. Keep workflow instructions in `SKILL.md`; place optional scripts and reference material alongside it; mark required capabilities and provide a manual fallback. Avoid hard-coded home directories, product APIs, credentials, or assumed tools. A host may need a reload before it discovers added skills.

## Local inventory snapshot

The available local Codex environment exposed 82 user skill files and 148 plugin-cache skill files at the time checked. That is a local snapshot, not a full account export or the complete public ecosystem. Plugin-specific skills are often tied to connected apps and APIs, so this project does not copy them wholesale. The design and coding pack distills reusable practices and links to source references instead.
