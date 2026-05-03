# Campanha Google Ads Psicologa Zuleide

Pacote pronto para subir no Google Ads Editor (gratuito).

## Arquivos

1. `01_palavras_chave.csv` palavras chave dos 2 grupos de anuncios
2. `02_palavras_chave_negativas.csv` lista de negativas no nivel da campanha
3. `03_anuncios_responsivos.csv` 2 anuncios prontos (1 por grupo)
4. `04_extensoes_sitelinks.csv` 4 sitelinks
5. `05_extensoes_callouts.csv` frases de destaque
6. `06_configuracao_campanha.csv` parametros da campanha (verba, locais, lance)
7. `07_codigo_conversao_whatsapp.html` codigo para colar no site e medir conversoes

## Como Subir Tudo (Passo a Passo)

### Etapa 1. Baixar o Google Ads Editor

1. Acesse `https://ads.google.com/intl/pt-BR_br/home/tools/ads-editor/`
2. Baixe e instale (Windows ou Mac, gratuito).

### Etapa 2. Conectar a Conta

1. Abra o Editor.
2. Clique em **Adicionar conta** e faca login com o e mail que vai administrar a conta da Psicologa Zuleide.
3. Se ainda nao existir conta no Google Ads, crie em `https://ads.google.com` antes (precisa cadastrar pais Brasil, fuso Sao Paulo, moeda BRL e cartao de credito).

### Etapa 3. Criar a Campanha Manualmente (1 minuto)

Antes de importar os CSVs, crie a casca da campanha:

1. No Editor, com a conta selecionada, clique em **Campanhas** no menu lateral > **+** > **Campanha de Pesquisa**.
2. Nome: `Psicologa Zuleide Captacao`
3. Tipo: **Pesquisa**
4. Redes: marque **Google Pesquisa** e DESMARQUE **Parceiros de pesquisa** e **Display**.
5. Orcamento: **R$ 13,00 por dia**
6. Estrategia de lance: **Maximizar cliques** com **CPC maximo R$ 1,50**
7. Locais: Santo Andre, Sao Bernardo do Campo, Sao Caetano do Sul, Maua, Diadema, Ribeirao Pires e Brasil
8. Idioma: **Portugues**
9. Programacao: **Segunda a Sabado, 08h as 21h**
10. Crie 2 grupos de anuncios vazios chamados exatamente `Terapia de Casal` e `Psicologo Online`.

### Etapa 4. Importar os CSVs

Para cada arquivo CSV abaixo, faca o mesmo procedimento:

1. No menu superior do Editor, clique em **Conta** > **Importar** > **Do arquivo**.
2. Selecione o arquivo CSV (comece pelo `01_palavras_chave.csv`).
3. O Editor vai mostrar uma previa. Confira se aparece **Adicionar X palavras chave** e clique em **Concluir e ver resultados**.
4. Repita para os arquivos 02, 03, 04 e 05.

Observacao: o arquivo `06_configuracao_campanha.csv` e so referencia para voce conferir as configuracoes que ja fez na Etapa 3. Nao precisa importar.

### Etapa 5. Publicar

1. No canto superior direito do Editor, clique em **Postar**.
2. Confirme. Em alguns segundos sua campanha esta no ar (aguardando revisao do Google, costuma sair em ate 24 horas).

### Etapa 6. Conversao no Site

Sem isso voce nao sabe quem esta convertendo.

1. No painel do Google Ads (web), va em **Ferramentas e configuracoes** > **Conversoes** > **+ Nova acao de conversao** > **Site**.
2. Crie uma conversao chamada `Clique WhatsApp`. Categoria: **Contato**. Valor: **R$ 30** (estimado por lead). Contagem: **Uma**.
3. O Google vai te mostrar duas coisas: **ID de conversao** (algo como `AW-1234567890`) e **Rotulo de conversao** (uma string tipo `abcDEF12345`).
4. Abra o arquivo `07_codigo_conversao_whatsapp.html`.
5. Substitua `AW-XXXXXXXXXX` pelo seu ID e `XXXXXXXX` pelo rotulo (sao 4 lugares no arquivo, use Localizar e Substituir).
6. Mande esse codigo para quem cuida do site `psicologazuleide.com.br` colar conforme as instrucoes dentro do proprio arquivo (BLOCO 1 no `<head>`, BLOCO 2 antes do `</body>`).
7. Aguarde 24h e teste clicando no botao do WhatsApp do site. Va em **Conversoes** > sua acao > deve aparecer "Verificada".

### Etapa 7. Extensoes Restantes (feitas no painel web)

Algumas extensoes o Editor nao sobe perfeitamente. Faca estas direto em `ads.google.com`:

1. **Chamada (Call extension):** numero `+55 11 99110 3374`
2. **Mensagem (WhatsApp asset):** numero `+55 11 99110 3374`, mensagem inicial: `Ola, vim pelo Google e quero agendar uma sessao.`
3. **Local (Location asset):** vincule o **Perfil da Empresa no Google** (se nao tiver, crie em `https://business.google.com`)

### Etapa 8. Otimizacao Semanal

A cada 3 dias entre na conta e:

1. Veja **Palavras chave > Termos de pesquisa**. Marque o que nao tem nada a ver e clique em **Adicionar como negativa**.
2. Pause palavras chave com mais de 30 cliques e zero conversoes.
3. Aumente o lance das palavras chave que converteram (vai em **Editar > Alterar lances**).

## Estimativa de Resultados

Verba R$ 200 totais. CPC medio esperado entre R$ 1,00 e R$ 1,50.

* 130 a 200 cliques no site
* 5 a 10 conversas no WhatsApp
* 1 a 3 pacientes fechados (a depender do atendimento e fechamento)

## Aviso Importante

Psicologia e categoria sensivel. O Google revisa manualmente. Se algum anuncio for reprovado por "saude", ja deixei os textos sem prometer cura ou usar termos clinicos pesados. Se mesmo assim cair, troque palavras como "ansiedade" por "bem estar emocional" e "autoestima" por "desenvolvimento pessoal".
