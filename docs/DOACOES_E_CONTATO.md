# LAUTE — Configuração responsável da área de doações

## Situação atual

A página `doacoes.html` foi preparada com um espaço reservado para o QR Code Pix e uma forma de entrar em contato por QR Code. **Não existe QR Code de pagamento ativo nesta versão.**

O espaço de Pix está em preparação porque o projeto institucional da LAUTE ainda precisa de autorização para recebimento e registro de recursos, conforme as regras da instituição de ensino.

## Antes de ativar o Pix

1. Confirmar que a instituição responsável autorizou formalmente a arrecadação e a divulgação de um meio de pagamento em nome da LAUTE.
2. Confirmar o titular da conta recebedora, seu vínculo com a atividade e as regras para prestação de contas.
3. Verificar se a chave é vinculada a CPF: sua publicação em site e repositório público expõe esse dado. Preferir chave aleatória Pix ou outra chave de titular autorizado quando aplicável.
4. Gerar QR Code Pix com os dados exatos do recebedor, validar que o aplicativo bancário exibe o titular correto e realizar verificação antes de publicar.
5. Identificar publicamente a natureza da contribuição, prestação de contas e informações de contato, somente após validação institucional.

## Formulário de contato

O formulário segue o conceito do Instituto 61: usa `mailto:`, abre o aplicativo de e-mail do visitante e **não envia dados sozinho**. Não exige servidor ou banco de dados, compatível com GitHub Pages.

## Atualização do site

Qualquer atualização enviada à branch `main` executa o workflow `.github/workflows/pages.yml`, caso GitHub Pages esteja ativado com Source = GitHub Actions.
