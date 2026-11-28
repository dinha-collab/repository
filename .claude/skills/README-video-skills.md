# Skills de vídeo (carrossel @guilhermemorais.ia, 26/11/2026)

Os repositórios abaixo apareceram no carrossel "10 repositórios" do @guilhermemorais.ia.
As skills ficam em `.claude/skills/`, onde o Claude Code as encontra sozinho ao abrir este repositório.
Cada pasta mantém o arquivo LICENSE do projeto de origem.

| # | Repositório | O que entrou aqui | Observação |
|---|---|---|---|
| 1 | heygen-com/hyperframes | `hyperframes`, `hyperframes-cli`, `hyperframes-registry`, `media-use`, `remotion-to-hyperframes`, `reverse-any-video`, `slideshow`, `style-sampling`, `figma` | O CLI roda com `npx hyperframes` (Node 22+) |
| 2 | kajisho5/ffmpeg-skill | `ffmpeg-skill` | Precisa de FFmpeg 6.1+ e Python 3.10+. Teste: `python3 .claude/skills/ffmpeg-skill/scripts/_contract.py doctor` |
| 3 | openai/whisper | não é skill: pacote Python | `pip install openai-whisper` |
| 4 | yt-dlp/yt-dlp | não é skill: programa de linha de comando | `pip install yt-dlp` |
| 5 | AgriciDaniel/claude-shorts | `shorts` (comando `/shorts`) | Dependências: `bash .claude/skills/shorts/setup.sh` |
| 6 | kurbaitaev/ghost-editor | `ghost-editor` | Feito e testado para Mac com Apple silicon. Rode `scripts/doctor.sh` e `scripts/library_restore.py`. A chave do Gemini é opcional |
| 7 | iart-ai/motion-skills | não instalado | É só um índice de 19 pacotes. Instale cada um à parte, por exemplo `npx skills add iart-ai/tiktok-video-skills` |
| 8 | zhuyansen/awesome-claude-video-skills | não instalado | É uma lista com links para outras skills, não uma skill |
| 9 | CloudAI-X/threejs-skills | 13 skills `threejs-*` | |
| 10 | LPengYang/MotionClone | não instalado | É um modelo de pesquisa (ICLR 2025) que precisa de GPU NVIDIA, conda e pesos grandes |
