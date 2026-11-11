# Como configurar a sincronização pela rede Wi-Fi do apiário

!!! danger "Compatibilidade do dispositivo"
    Este recurso é compatível apenas com dispositivos fabricados após agosto de 2026. Dispositivos anteriores também podem recebê-lo, mas precisam de atualização na fábrica. Atualmente não há um pacote para instalação pelo usuário.

Este procedimento permite que o dispositivo envie dados automaticamente ao aplicativo pela rede Wi-Fi do apiário conectada à Internet. Após a configuração, o telefone pode estar em qualquer lugar com Internet e o dispositivo não precisa de um cartão SIM próprio.

!!! danger "Recurso adicional: não use como único canal"
    A sincronização depende de um serviço externo de retransmissão. Com o aumento da carga ou após o limite gratuito de tráfego, ele pode ficar temporariamente instável, limitado ou pago. Não dependa dele como único canal principal. Mantenha a opção de obter dados por GSM, Bluetooth, conexão Wi-Fi direta ao dispositivo ou microSD.

!!! note "Antes de começar"
    - O dispositivo já deve ter sido adicionado ao aplicativo BeeApiary.
    - O aplicativo deve ter recebido dados do dispositivo ao menos uma vez [por SMS](configure-gsm.md) ou sincronizado [por BLE](configure-bluetooth-sync.md).
    - O telefone precisa ter acesso à Internet durante o registro.
    - Uma rede Wi-Fi de 2,4 GHz com Internet deve estar disponível perto do dispositivo. Tenha o nome (SSID) e a senha em mãos.

## Registre o dispositivo no aplicativo

Nesta parte não é necessário conectar-se ao próprio dispositivo.

1. Abra o menu principal e selecione **Registro na nuvem**.

    ![Registro na nuvem no menu principal do BeeApiary](../../assets/en/app/main-menu/app-main-menu.png){ .doc-screenshot }

2. Em **Dispositivos**, selecione o dispositivo desejado e toque em **Adicionar**.

    Se ainda não houver uma conta na nuvem, o aplicativo criará uma ao registrar o primeiro dispositivo.

    ![Seleção de dispositivo existente](../../assets/en/guides/configure-wifi-sync/select-existing-device.jpg){ .doc-screenshot }

3. Verifique se o dispositivo desapareceu da lista de adição e apareceu entre os registrados.

    ![Resultado do registro do dispositivo](../../assets/en/guides/configure-wifi-sync/cloud-registration-result.jpg){ .doc-screenshot }

    Após o registro, o aplicativo mostra:

    - o estado **Registro na nuvem — registrado**;
    - o Cloud ID desse registro;
    - o número em **Dispositivos registrados**;
    - o código de recuperação do acesso ao registro.

    O serviço também cria as chaves necessárias à comunicação posterior com o dispositivo. **Sincronizar dispositivos manualmente** não é necessário para a configuração inicial normal.

### Excluir a conta na nuvem

Para excluir a conta, toque em **Excluir conta** e confirme. A conta e os dados de registro de todos os dispositivos vinculados serão excluídos. Os dispositivos e as medições permanecem no aplicativo.

![Confirmação de exclusão da conta na nuvem](../../assets/en/guides/configure-wifi-sync/delete-account-confirmation.jpg){ .doc-screenshot .cloud-delete-confirmation }

Após a confirmação do servidor, aparece o estado **não registrado**. Se o aplicativo informar um período de espera, aguarde seu término antes de registrar novamente.

![Estado após excluir a conta na nuvem](../../assets/en/guides/configure-wifi-sync/cloud-account-deleted.jpg){ .doc-screenshot }

Depois de criar uma nova conta, transfira suas configurações ao dispositivo conforme explicado abaixo.

## Defina a rede do apiário

!!! warning "Wi-Fi do dispositivo: somente 2,4 GHz"
    As balanças BeeApiary só oferecem suporte a Wi-Fi de 2,4 GHz. Escolha um SSID de 2,4 GHz: elas não se conectam a uma rede somente de 5 GHz. Se o roteador usar um SSID para as duas bandas, 2,4 GHz deve estar ativado; não é necessário desativar 5 GHz nem criar outro nome de rede. A restrição aplica-se às balanças; o telefone remoto pode usar qualquer conexão disponível à Internet.

4. Em **Rede Wi-Fi do dispositivo**, informe o nome (SSID) e a senha da rede de 2,4 GHz disponível perto do dispositivo e toque em **Salvar**. Não use um SSID de rede somente de 5 GHz.

    ![Inserção das configurações Wi-Fi do apiário](../../assets/en/guides/configure-wifi-sync/enter-apiary-wifi-settings.jpg){ .doc-screenshot }

5. Após salvar, o botão **Salvar** desaparece. Isso significa que as configurações foram salvas no aplicativo e estão prontas para transferência.

    ![Configurações Wi-Fi salvas no aplicativo](../../assets/en/guides/configure-wifi-sync/saved-apiary-wifi-settings.jpg){ .doc-screenshot }

    Se alterar o nome da rede ou a senha, o botão aparecerá novamente. Toque nele para salvar os novos valores.

6. Toque na seta de voltar. O aplicativo informa que o registro foi salvo, mas as configurações ainda precisam ser gravadas no dispositivo.

    ![Configurações prontas para transferência ao dispositivo](../../assets/en/guides/configure-wifi-sync/settings-ready-for-device.jpg){ .doc-screenshot }

## Transfira as configurações ao dispositivo

7. [Conecte o telefone ao ponto de acesso do dispositivo](../quick-start/local-wifi.md): ative ou reinicie o dispositivo com a chave magnética, conecte-se a **apiary_net** e verifique se a página inicial da interface web do dispositivo abre.
8. Sem desconectar de **apiary_net**, volte ao BeeApiary.
9. Quando o aplicativo perguntar se deve baixar o arquivo do dispositivo próximo, toque em **Sim** e aguarde o fim do download.

    ![Solicitação de download do arquivo do dispositivo próximo](../../assets/en/guides/download-archive/nearby-device-archive-prompt.jpg){ .doc-screenshot }

10. No diálogo de transmissão de dados, selecione **Wi-Fi pela nuvem** e toque em **Sim** para gravar as configurações no dispositivo.

    ![Seleção de Wi-Fi pela nuvem](../../assets/en/guides/configure-wifi-sync/transfer-cloud-settings-prompt.jpg){ .doc-screenshot }

    As três primeiras opções são mutuamente exclusivas: escolha um método principal.

    - **Wi-Fi pela nuvem** — as balanças enviam medições à nuvem pela rede Wi-Fi do apiário.
    - **GPRS pela nuvem** — enviam medições à nuvem pela Internet móvel do cartão SIM.
    - **SMS** — enviam medições em mensagens SMS pela rede móvel, sem Internet móvel.

    !!! warning "Atenção — SMS no iPhone"
        A sincronização automática de medições do BeeApiary por SMS no iPhone não é compatível.

    **Bluetooth (BLE)** pode ser adicionado separadamente a qualquer um dos três métodos principais. O telefone procura as balanças, enquanto elas aguardam a conexão. Isso pode aumentar o consumo de energia e reduzir a duração da bateria das balanças.

    Ao selecionar Bluetooth junto com um método principal e tocar em **Sim**, aparece um aviso. Toque em **Sim** para confirmar a combinação ou em **Não** para voltar à seleção e deixar apenas Wi-Fi.

    ![Aviso de consumo ao combinar Bluetooth com outro método](../../assets/en/guides/configure-wifi-sync/wifi-bluetooth-energy-warning.jpg){ .doc-screenshot }

11. Após a gravação, o aplicativo informa que as configurações foram salvas e que o dispositivo deve ser reiniciado para aplicá-las.

    ![Confirmação de gravação das configurações](../../assets/en/guides/configure-wifi-sync/cloud-settings-transfer-success.jpg){ .doc-screenshot }

12. Desconecte o telefone de **apiary_net**.
13. Para aplicar as configurações imediatamente, [reinicie o dispositivo com a chave magnética](../guides/set-up-device.md#activation-reset). Ou aguarde sem reiniciar até o próximo ciclo horário programado.

Pronto: no próximo ciclo, o dispositivo se conectará à rede Wi-Fi definida e começará a enviar dados automaticamente ao aplicativo.

!!! note "Verificação local opcional"
    Normalmente não são necessárias outras ações. Se necessário, [verifique as configurações de sincronização na interface web do dispositivo](verify-wifi-sync-settings.md), sem alterar outros parâmetros.

O funcionamento e as condições de armazenamento são descritos em [Conexão Wi-Fi do dispositivo](../system/local-wifi.md#apiary-wifi-routing).
