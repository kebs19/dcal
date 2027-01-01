---
title: Glossário Técnico
description: >-
  Versão: Base consolidada Escopo: Interface gráfica (wxPython), mensagens de
  erro, relatórios colorimétricos e documentação associada.
---
# Glossário Técnico — DisplayCAL (pt-BR)

Versão: Base consolidada Escopo: Interface gráfica (wxPython), mensagens de erro, relatórios colorimétricos e documentação associada.

## 1. Regras gerais de tradução e formatação

- Preservar variáveis e placeholders sem tradução: `%s`, `%i`, `%.1f` (e demais especificadores de formato).
- Preservar marcações e tags intactas: `<font weight='bold'>`, entidades e quebras de linha.
- Preservar extensões e nomes de arquivos de referência: `.icc`, `.icm`, `.cal`, `.ti1`, `.ti3`, `.ccmx`, `.ccss`.
- Manter siglas e padrões técnicos sem tradução: `ICC`, `LUT`, `3D LUT`, `PCS`, `CMM`, `OSD`, `EDID`, `VCGT`, `ΔE`, `D65`, `D50`, `sRGB`, `Adobe RGB`, `P3`, `Rec. 709`, `Rec. 1886`, `Rec. 2020`, `ISO-3664 P1/P2`, `CIE 116-1995`.
- Pontuação e números: usar vírgula decimal (`0,02`, `2,2`), aspas tipográficas quando aplicável e imperativo direto/neutro em ações de UI.
- Layout (wxPython): como os *sizers* expandem botões e linhas automaticamente para acomodar textos maiores, priorizar o termo canônico em títulos, diálogos e ajudas; só usar formas curtas aprovadas onde o estiramento quebrar o alinhamento ou a largura útil da janela.

## 2. Tabela terminológica oficial

| **Termo / Chave (EN)** | Padrão pt-BR | Alternativa curta / Contexto específico | Proibido / Evitar |
| ------------------------------------ | -------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------- |
| **Profiling** | Criação de perfil | Configurações de criação de perfil | perfilagem, perfilamento |
| **Calibration** | Calibração | Ajuste de monitor e curvas 1D LUT / VCGT | calibragem (no sentido de hardware/UI do SO) |
| **Characterization** | Caracterização | Textos técnicos/normativos sobre resposta física | — |
| **Patch** | Amostra de calibração | amostras (apenas em contadores/espaços apertados) | patch, swatches (de impressão) |
| **Testchart** | Carta de teste de cores | Manter nomes de arquivos originais | carta de teste (quando puder confundir com Pantone) |
| **Whitepoint** | Ponto de branco | Manter D65, D50 e coordenadas xy | ponto branco |
| **Blackpoint / Black level** | Ponto de preto / Nível de preto | Correção de matiz do ponto preto | ponto preto |
| **Colorimeter** | Colorímetro | Arquivos/avisos de sensores triestímulo e .ccmx | ferramenta de calibração |
| **Spectrophotometer / Spectrometer** | Espectrofotômetro | Leitura espectral em mídia ou tela | espectrômetro (evitar alternância no projeto) |
| **Instrument** | Instrumento | Hardware físico de medição (colorímetro/espectrofotômetro) | ferramenta de calibração, aparelho (em contexto técnico) |
| **Gamut (espaço de cor)** | Gama de cores / A gama | Gama de cores (rótulos/cabeçalhos); fora de gama; mapeamento de gama | alcance de saída, gamute |
| **Gamma (curva/expoente)** | O gama | Gama (com valor numérico, ex.: gama 2,2); curva gama | — |
| **Video card gamma table (VCGT)** | Tabela gama da placa de vídeo | curvas de calibração (apenas em chaves curtas/erros) | — |
| **Device link profile** | Perfil de ligação de dispositivo | Manter 3D LUT quando aplicável | abreviações inventadas |
| **Rendering intent** | Intenção de renderização | perceptual, colorimétrica relativa, colorimétrica absoluta, saturação | — |
| **Tone response curve (TRC)** | Curva de resposta tonal | curva tonal (apenas por limitação de espaço) | — |
| **Display** | Monitor / Dispositivo de vídeo | Monitor (UI cotidiana); dispositivo de vídeo (formal/genérico) | — |
| **Viewing conditions** | Condições de visualização | Manter códigos ISO/CIE | — |
| **Clipping** | Recorte | Pode incluir (clipping) na 1ª ocorrência de aviso | — |
| **Flare** | Reflexo parasita | Pode incluir (flare) em relatórios ópticos | — |
| **Warm-up** | Aquecimento | Estabilização de monitor ou instrumento | — |

## 3. Exclusões críticas (anti-ruído)

- Nunca usar "ferramenta de calibração" para hardware físico (evita associação com o assistente visual do Windows).
- Nunca misturar "amostra de calibração" com vocabulário de catálogos de tinta/impressão.
- Em rótulos isolados sem artigo, desambiguar `gamut` com **Gama de cores** (ou modificadores como *cobertura*, *volume*, *mapeamento*) e `gamma` com contexto numérico/de canal.