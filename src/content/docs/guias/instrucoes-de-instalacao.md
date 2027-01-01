---
title: Instruções de instalação
description: Como instalar o DisplayCAL no Windows e calibrar o monitor.
tableOfContents: false
---

Passo a passo no **Windows**, com o DisplayCAL 3.10.1. Você precisa de um colorímetro, calibrador ou espectrofotômetro. Clique em uma imagem para ampliar.

| Passo | O que fazer | Tela |
|---|---|---|
| **1. Baixe e instale** | Baixe o instalador para Windows na [página oficial de versões](https://github.com/eoyilmaz/displaycal-py3/releases). Se aparecer o **Microsoft Visual C++**, aceite os termos e clique em **Instalar**. | [![Passo 1: Baixe e instale](/uploads/instalacao/01.webp)](/uploads/instalacao/01.webp) |
| **2. Idioma do instalador** | Escolha o idioma inglês e clique em **OK**. No próximo passo o programa será traduzido inteiro para o português.| [![Passo 2: Idioma do instalador](/uploads/instalacao/02.webp)](/uploads/instalacao/02.webp) |
| **3. Tarefas adicionais** | Deixe marcado **Let DisplayCAL handle calibration loading** e clique em **Next** até terminar. | [![Passo 3: Tarefas adicionais](/uploads/instalacao/03.webp)](/uploads/instalacao/03.webp) |
| **4. ArgyllCMS** | Ao abrir o programa, ele avisa que falta o ArgyllCMS, o motor de cores. Escolha **Download** e clique em **OK**. | [![Passo 4: ArgyllCMS](/uploads/instalacao/04.webp)](/uploads/instalacao/04.webp) |
| **5. Confirmar o download** | Clique em **Download**. | [![Passo 5: Confirmar o download](/uploads/instalacao/05.webp)](/uploads/instalacao/05.webp) |
| **6. Nova interface** | Neste guia usamos a interface atual: clique em **Not now**. | [![Passo 6: Nova interface](/uploads/instalacao/06.webp)](/uploads/instalacao/06.webp) |
| **7. Idioma do programa** | Na tela principal, abra o menu **Language** e escolha **Português (Brasil)**. | [![Passo 7: Idioma do programa](/uploads/instalacao/07.webp)](/uploads/instalacao/07.webp) |
| **8. Reiniciar** | Clique em **Yes** para reiniciar o DisplayCAL. | [![Passo 8: Reiniciar](/uploads/instalacao/08.webp)](/uploads/instalacao/08.webp) |
| **9. Contribuição** | A contribuição é opcional. Para seguir, clique em **Agora não**. | [![Passo 9: Contribuição](/uploads/instalacao/09.webp)](/uploads/instalacao/09.webp) |
| **10. Iniciando** | Aguarde o programa abrir. | [![Passo 10: Iniciando](/uploads/instalacao/10.webp)](/uploads/instalacao/10.webp) |
| **11. Drivers do calibrador** | Se o campo **Instrumento** estiver vazio, abra **Ferramentas → Instrumento → Instalar drivers de instrumentos do ArgyllCMS**. | [![Passo 11: Drivers do calibrador](/uploads/instalacao/11.webp)](/uploads/instalacao/11.webp) |
| **12. Baixar drivers** | Clique em **Baixar e instalar**. Novos drivers são adicionados a cada lançamento do mercado. Caso não consiga instalar o driver neste passo, busque pelo arquivo do ArgyllCMS e instale o C:\Argyll_V3.5.0_win64_exe.zip\Argyll_V3.5.0\usb\ArgyllCMS_install_USB.exe, disponível em: https://www.argyllcms.com/downloadwin.html | [![Passo 12: Baixar drivers](/uploads/instalacao/12.webp)](/uploads/instalacao/12.webp) |
| **13. Monitor e instrumento** | Conecte o calibrador e confira se ele aparece em **Instrumento** (aqui, Spyder 2024). Deixe o monitor aquecer por 30 minutos para estabilizar a luz dos Leds e deixe o calibrador ligado para aquecer os seus filtros de cor. | [![Passo 13: Monitor e instrumento](/uploads/instalacao/13.webp)](/uploads/instalacao/13.webp) |
| **14. Calibração** | Exemplo usado: ponto de branco **6500 K**, nível de branco **120 cd/m²** e curva **Gamma 2.2**. Marque **Ajuste interativo do monitor**. | [![Passo 14: Calibração](/uploads/instalacao/14.webp)](/uploads/instalacao/14.webp) |
| **15. Criar perfil** | Mantenha a qualidade **Alta** e a tabela **Otimizado automaticamente**. Depois clique em **Calibrar e Criar Perfil**. | [![Passo 15: Criar perfil](/uploads/instalacao/15.webp)](/uploads/instalacao/15.webp) |
| **16. Ajuste interativo** | Posicione o calibrador na tela, clique em **Iniciar medição**, ajuste os controles do monitor de raios Vermelho, Verde e Azul (RGB) + Brilho, até as barras chegarem ao centro indicado no programa e clique em **Avançar para calibração**. | [![Passo 16: Ajuste interativo](/uploads/instalacao/16.webp)](/uploads/instalacao/16.webp) |
| **17. Calibrando** | Não mova o calibrador nem cubra a área de medição. | [![Passo 17: Calibrando](/uploads/instalacao/17.webp)](/uploads/instalacao/17.webp) |
| **18. Medindo o perfil** | Aguarde o fim das medições. | [![Passo 18: Medindo o perfil](/uploads/instalacao/18.webp)](/uploads/instalacao/18.webp) |
| **19. Instalar o perfil** | Clique em **Instalar perfil**. | [![Passo 19: Instalar o perfil](/uploads/instalacao/19.webp)](/uploads/instalacao/19.webp) |
| **20. Verificação (opcional)** | Na aba **Verificação**, clique em **Relatório de medição** para conferir a precisão do perfil. | [![Passo 20: Verificação (opcional)](/uploads/instalacao/20.webp)](/uploads/instalacao/20.webp) |
