Para criar uma skill na Alexa, acesse https://developer.amazon.com/alexa/console/ask na mesma conta a qual sua Alexa está conectada.

No seu perfil crie aperte no botão "criar skill"

- Na primeira aba dê um nome para a skill e configure a linguagem para portuguese(BR)
- Na segunda aba, escolha a categoria (eu coloquei jogos & trivia), escolha o model custom e no Hosting services escolha Alexa-hosted(Node.js)
- Na próxima tela, escolha o template "Start from Scratch" e clique em Import Skill (ou Create).

ABA BUILD

Após criada a skill, já estará na aba build em que você vai construir os comandos.

- Clique em Interaction Model e em intents, já vai ter algumas intents. Apague a HelloWorldIntent
- Clique em +add intent para adicionar
- Primeiramente crie uma intent na opção Create custom intent, aí você digita "InspiracaoIntent". Você pode colocar o nome que quiser, mas terá que alterar na linha 23 do index.
![alt text](image-2.png)
- Agora você vai criar mais duas intent que já são próprias da Amazon, então ao adicioná-las, você marca "Use an existing intent from Alexa's built-in library" e pesquisa "AMAZON.YesIntent" e clica em adicionar. Depois pesquisa "AMAZON.NoIntent" e adiciona também.
![alt text](image-3.png)

!!!Na parte superior da página clique em "save" e depois em "build skill" (ETAPA MUITO IMPORTANTE)!!!

Na aba lateral clique em "Invocations" e depois em "Skill Invocations Name". Nessa página você vai colocar a forma com que você quer falar com a alexa para abrir aquela skill. Você pode escolher o que quiser, mas deixe em letras minúsculas e tente colocar algo que não seja fácil da Alexa se confundir. Eu coloquei "me inspire agora"

!!!Na parte superior da página clique em "save" e depois em "build skill" (ETAPA MUITO IMPORTANTE)!!!

ABA CODE

Agora você precisa ir na aba code para modificar o código. Apague todo o INDEX e coloque o que está nesse repositório. Também modifiquei o packege.json para ficar com o nome que eu queria dentro do aplicativo da Alexa, mas você pode personalizar isso.

Clique em "New file" no canto superior direito e adicione um novo arquivo chamado respostas.js. Como ele precisa ficar dentro da pasta lambda, você coloca como nome "lambda/respostas.js" assim como indicado pela imagem.
![alt text](image-4.png)

Depois de criá-lo, adicione o código desse repositório. Se quiser modificar as frases, lembre-se da separação por vírgula.

!!!Na parte superior da página clique em "save" e depois em "deploy" (ETAPA MUITO IMPORTANTE)!!!

Se quiser testar você vai na aba test na parte superior e na parte escrita "off" mude para "development". O site vai querer abrir seu microfone, mas para testar é bem melhor escrevendo. Na parte lateral esquerda Digite "abrir (frase/palavra que você colocou em Skill Invocations Name)". No meu caso seria "abrir me inspirar agora". É esperado receber uma frase aleatória da lista de resposta e ela perguntar se quer outra reflexão, ao que você pode responder que sim diversas vezes até dizer não e ela parar.

Infelizmente, toda vez que for abrir a skill, terá que dizer "abrir" antes do chamado da skill, mas tem como mudar isso no próprio aplicativo da alexa, em que você cria uma rotina para que toda vez que ela escutar "me inspire" execute a ação de "abrir me inspire agora", ficando igual a seguinte imagem:
![alt text](image-5.png)