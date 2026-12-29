import DefinitionBox from "@/components/DefinitionBox";
import { FOLHA_DO_PLANO, linkItera } from "@/lib/curso";
import type { Textos } from "./tipos";

const BOTAO =
  "mt-6 w-full sm:w-auto inline-flex justify-center bg-evergreen !text-bone font-semibold text-[16px] px-7 py-4 rounded-lg !no-underline transition-colors hover:bg-evergreen-700";

export const MODULO_5: Textos = {
  "como-identificar-tendencia": {
    respostaRapida:
      "Topos e fundos cada vez mais altos mostram tendência de alta. Cada vez mais baixos, de baixa. A média de 20 ajuda: preço acima dela e linha subindo, procure compra. Preço abaixo e linha descendo, procure venda.",
    faq: [
      {
        q: "O que faço quando o mercado está de lado?",
        a: "Espere. Sem direção clara, o plano deste curso fica de fora.",
      },
      {
        q: "O que é recuo?",
        a: "É quando o preço descansa e volta pra perto da média, dentro de uma tendência. É a entrada que o curso treina.",
      },
    ],
    corpo: (
      <>
        <p>
          Entrar junto com o movimento que já está andando deixa a leitura mais
          simples.
        </p>
        <DefinitionBox termo="Tendência de alta">
          O preço sobe, descansa e sobe de novo. Cada topo fica acima do topo
          anterior e cada fundo, acima do fundo anterior.
        </DefinitionBox>
        <h2>A média de 20 como bússola</h2>
        <table>
          <thead>
            <tr>
              <th>O que você vê</th>
              <th>O que você procura</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Preço acima da média e linha subindo</td>
              <td>Só compra</td>
            </tr>
            <tr>
              <td>Preço abaixo da média e linha descendo</td>
              <td>Só venda</td>
            </tr>
            <tr>
              <td>Preço cruzando a linha toda hora</td>
              <td>Esperar</td>
            </tr>
          </tbody>
        </table>
        <h2>A hora de entrar</h2>
        <p>
          Espere o preço voltar pra perto da média. Quando um candle verde fecha
          ali, numa tendência de alta, o comprador pode estar voltando. Às vezes
          funciona, às vezes não. Por isso o stop entra junto.
        </p>
      </>
    ),
  },
  "plano-de-trade": {
    respostaRapida:
      "Um plano de trade cabe em cinco linhas: o que você opera e em que horário, o lado, a entrada, o stop e o alvo, e a hora de parar.",
    faq: [
      {
        q: "Dá pra errar mais do que acertar e terminar positivo?",
        a: "Na conta, sim. Quatro ganhos de R$ 40 dão R$ 160 e seis perdas de R$ 20 dão R$ 120. Sobram R$ 40 antes dos custos. É um exemplo, sem promessa de resultado.",
      },
      {
        q: "Posso mudar o plano no meio do dia?",
        a: "Deixe as mudanças pra depois do pregão, com o caderno aberto e a cabeça fria.",
      },
    ],
    corpo: (
      <>
        <p>
          Com o plano na mesa, você já sabe o que fazer antes de o mercado
          abrir.
        </p>
        <h2>O plano da Ana, linha por linha</h2>
        <table>
          <thead>
            <tr>
              <th>Linha</th>
              <th>Exemplo da Ana</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1. O que e quando</td>
              <td>Mini índice, das 9h30 às 11h</td>
            </tr>
            <tr>
              <td>2. Lado</td>
              <td>Preço acima da média, só compra</td>
            </tr>
            <tr>
              <td>3. Entrada</td>
              <td>Recuo até a média, com candle verde fechado</td>
            </tr>
            <tr>
              <td>4. Stop e alvo</td>
              <td>1 contrato, stop de 100 pontos, alvo de 200</td>
            </tr>
            <tr>
              <td>5. Hora de parar</td>
              <td>R$ 60 de perda ou R$ 80 de ganho</td>
            </tr>
          </tbody>
        </table>
        <h2>Agora é a sua vez</h2>
        <p>
          Imprima a folha, preencha com os seus números e deixe do lado do
          computador.
        </p>
        <a href={FOLHA_DO_PLANO} download className={BOTAO}>
          Baixar a folha do plano (PDF)
        </a>
      </>
    ),
  },
  "replay-de-mercado": {
    respostaRapida:
      "O replay repete um pregão que já aconteceu, com o preço andando na tela e dinheiro de mentira. Serve pra treinar à noite ou no fim de semana.",
    faq: [
      {
        q: "O replay manda ordem pra corretora?",
        a: "Não. Tudo acontece dentro do TNT, com dinheiro de mentira.",
      },
      {
        q: "Quantos dias devo treinar antes do dinheiro real?",
        a: "O curso sugere pelo menos vinte pregões seguindo o seu plano.",
      },
    ],
    corpo: (
      <>
        <p>
          Trabalha o dia todo? Você pode operar o pregão da semana passada hoje
          à noite, no sofá.
        </p>
        <h2>Como usar no TNT</h2>
        <ol className="list-decimal">
          <li>Abra Ferramentas e clique em Replay.</li>
          <li>Escolha um dos últimos pregões e clique em Treinar.</li>
          <li>Aperte o play. Se estiver devagar, acelere.</li>
          <li>Apareceu a sua entrada? Pause, olhe a folha e decida.</li>
          <li>Compre ou venda com o seu plano ligado.</li>
        </ol>
        <h2>O desafio dos 20 pregões</h2>
        <p>Pra um dia contar, você precisa de três coisas:</p>
        <ul className="list-disc">
          <li>limite de perda ligado;</li>
          <li>pelo menos uma operação;</li>
          <li>não passar do limite em nenhum momento.</li>
        </ul>
        <p>
          O desafio mede disciplina. Lucro não entra na conta, porque seguir o
          plano vem antes.
        </p>
      </>
    ),
  },
  "primeiro-trade": {
    respostaRapida:
      "Antes de clicar, confira quatro coisas: horário, tendência, recuo e candle fechado. Quatro respostas sim? Entre com um contrato, stop e alvo armados, na simulação.",
    faq: [
      {
        q: "Quando passo pro dinheiro de verdade?",
        a: "Depois de vinte pregões de treino seguindo o plano. Aí, um contrato só e apenas com o dinheiro que você separou.",
      },
      {
        q: "O que faço depois do curso?",
        a: "Complete os vinte pregões no replay, com a sua folha do lado, e volte às aulas em que tiver dúvida.",
      },
    ],
    corpo: (
      <>
        <p>
          Você começou sem saber o que era um ponto. Agora vai fazer um trade
          completo, do plano ao clique.
        </p>
        <h2>As quatro perguntas antes do clique</h2>
        <ol className="list-decimal">
          <li>O horário está na minha janela?</li>
          <li>O preço está acima da média e ela está subindo?</li>
          <li>O preço recuou até perto da linha?</li>
          <li>O candle verde fechou?</li>
        </ol>
        <p>
          Faltou um sim? Espere. Pra venda, as perguntas são as mesmas, viradas
          pro outro lado.
        </p>
        <h2>Do clique até a saída</h2>
        <p>
          Simulação ligada, um contrato, estratégia “Meu plano”. Clicou, stop e
          alvo nascem no gráfico. Tire a mão do mouse e deixe o plano trabalhar.
        </p>
        <h2>Seus próximos passos</h2>
        <ul className="list-disc">
          <li>Complete vinte pregões de treino.</li>
          <li>Anote as três perguntas da aula 4 no fim de cada dia.</li>
          <li>
            Ainda sem conta? A Itera te ajuda a dar o primeiro passo. Eu sou
            sócio da Itera.
          </li>
        </ul>
        <a href={linkItera(20)} target="_blank" rel="noopener" className={BOTAO}>
          Abrir minha conta na Itera
        </a>
      </>
    ),
  },
};
