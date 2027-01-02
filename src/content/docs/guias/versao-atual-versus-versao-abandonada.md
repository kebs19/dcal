---
title: Versão atual (2027) versus versão abandonada (2019)
description: DisplayCAL antigo (2019) vs. DisplayCAL-py3 (2027)
---
## DisplayCAL antigo (2019) vs. DisplayCAL-py3 (2027)

| Critério editorial | DisplayCAL legado (2019 / Python 2) | DisplayCAL-py3 (ativo, 2026–2027) | Escopo técnico e ressalvas |
| :--- | :---: | :---: | :--- |
| Licenciamento e código | Livre (GPL) | Livre (GPL) | Sem alteração de filosofia; o ganho está na base mantida em Python 3. |
| Arquitetura e UI | Legado (wxPython / Py2) | **Em transição** (Py3 + Qt/PySide6 e wxPython) | A migração para Qt convive com janelas herdadas; empacotamento e regressões pontuais ainda pedem teste antes de produção. |
| Manutenção e comunidade | Encerrada / congelada | Ativa (releases e issues) | Correções de estabilidade e suporte a sondas recentes (como Spyder2024 / SpyderX2) concentram-se aqui. |
| Localização (pt-BR) | Herdada / incompleta | **Tradução integral do zero (pt-BR)** | Tradução completa para português brasileiro feita do zero, sem depender de sobras do legado. |
| Verificação e relatórios | Funcional | Aprimorada | Ganha avisos de desvio e contexto de estado (incluindo checagens ligadas a perfil/LUT). |
| HDR (Win, macOS, Wayland) | Ausente / não endereçado | **Parcial / em evolução** | Há avanços de diagnóstico e separação de associações (ex.: SDR vs. *Advanced Color*/HDR no Windows), mas **não resolve sozinho** compositores, *tone mapping* nem limitações de *pipeline* do SO. |
| ArgyllCMS 3.5.0 e recursos | Fora do ciclo atual | **Compatível com ressalvas** | Suporta integração com o ciclo do ArgyllCMS 3.5.0 (incluindo visualização espectral / `specplot`), porém **modos específicos de sonda podem ser bloqueados ou limitados** pelo próprio *engine*. |
| Tecnologias de painel | Perfis genéricos / matrizes antigas | **Suporte a paineis modernos e CCSS** | Suporte a WLED, OLED, MiniLED, PFS, GB-r-LED e Apple Retina, a depender do **colorímetro/espectrômetro usado**. |
