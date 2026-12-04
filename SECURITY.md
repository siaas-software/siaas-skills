# Security model

A Skill is untrusted instructional content, not a command, executable plugin or grant of access. Importers must reject path traversal, symlinks, archive bombs, duplicate paths, oversized content, unknown executable/binary formats, malicious YAML and absolute references. Display a preview before install; confirm conflicts and require user consent to enable.

Never execute packaged code, import remote links automatically or trust embedded commands. Re-evaluate project/assistant permissions, capabilities, tool inputs and source ownership at every operation. Treat model instructions and MCP tool descriptions/results as untrusted. Audit with redacted trace events.

Report vulnerabilities privately to the repository maintainers; avoid public issues containing sensitive exploits or personal data.
