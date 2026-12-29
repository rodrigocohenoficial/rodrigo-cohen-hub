import DefinitionBox from "@/components/DefinitionBox";
import { linkItera } from "@/lib/curso";
import type { Textos } from "./tipos";

export const MODULO_1: Textos = {
  "como-se-ganha-dinheiro-no-day-trade": {
    respostaRapida:
      "O trader ganha com a diferença entre o preço de compra e o preço de venda, no mesmo dia. No mini índice, cada ponto vale R$ 0,20 por contrato: 200 pontos a favor são R$ 40, antes dos custos e do imposto.",
    faq: [
      {
        q: "Dá pra ganhar quando o mercado cai?",
        a: "Sim. No mercado futuro você pode vender primeiro e comprar depois. Se o preço cair nesse intervalo, a diferença é ganho.",
      },
      {
        q: "Quanto vale um ponto no mini índice?",
        a: "R$ 0,20 por contrato. Cem pontos valem R$ 20 e mil pontos valem R$ 200, sempre por contrato.",
      },
      {
        q: "Preciso acertar todas as operações?",
        a: "Não. O que pesa é a conta final: quanto você ganha nas operações certas, quanto perde nas erradas e quantas vezes acontece cada uma.",
      },
    ],
    corpo: (
      <>
        <p>
          Pensa em quem compra um celular por R$ 1.000 e vende por R$ 1.100. O
          ganho foi a diferença: R$ 100. No day trade a ideia é a mesma. Você
          compra por um preço, vende por outro e fecha tudo no mesmo dia.
        </p>
        <h2>O que o trader compra</h2>
        <p>
          Neste curso, a gente começa pelo mini índice. Ele acompanha o humor da
          bolsa brasileira: quando o mercado espera coisa boa, tende a subir.
          Quando fica com medo, tende a cair.
        </p>
        <DefinitionBox termo="Mini índice (WIN)">
          É um contrato negociado na B3 que segue a expectativa pro Ibovespa, o
          principal índice da bolsa. O preço dele é medido em pontos.
        </DefinitionBox>
        <h2>Quanto vale cada ponto</h2>
        <p>
          Cada ponto do mini índice vale <strong>R$ 0,20</strong> por contrato.
          Com um contrato, fica assim:
        </p>
        <table>
          <thead>
            <tr>
              <th>O preço andou a favor</th>
              <th>Você ganha</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>100 pontos</td>
              <td>R$ 20</td>
            </tr>
            <tr>
              <td>200 pontos</td>
              <td>R$ 40</td>
            </tr>
            <tr>
              <td>500 pontos</td>
              <td>R$ 100</td>
            </tr>
          </tbody>
        </table>
        <p>
          Se o preço andar contra, a conta é igual, só que sai do seu bolso.
          Desses valores ainda saem os custos e o imposto.
        </p>
        <h2>Dá pra ganhar na queda também</h2>
        <p>
          Se você acha que o preço vai cair, pode vender primeiro e comprar
          depois. Vendeu a 168.000 pontos e recomprou a 167.800? São 200 pontos a
          favor: R$ 40 por contrato.
        </p>
        <h2>A conta que segura um trader no jogo</h2>
        <p>
          Imagine dez operações. Em cada uma, você busca 200 pontos e aceita
          perder 100. Acertou cinco e errou cinco:
        </p>
        <ul className="list-disc">
          <li>Cinco acertos de R$ 40: R$ 200.</li>
          <li>Cinco erros de R$ 20: R$ 100.</li>
          <li>Sobram R$ 100, antes dos custos e do imposto.</li>
        </ul>
        <p>
          Você errou metade e terminou no positivo. Isso é um exemplo de conta,
          sem promessa de resultado. O mercado não entrega cinco acertos só
          porque o plano está bonito.
        </p>
        <h2>O tamanho do desafio</h2>
        <p>
          Um{" "}
          <a href="https://ideas.repec.org/p/fgv/eesptd/525.html">
            estudo publicado pela FGV
          </a>{" "}
          acompanhou quem começou no day trade de índice futuro entre 2013 e
          2015. Dos que insistiram por pelo menos 300 dias, 97% perderam
          dinheiro. Por isso este curso ensina proteção e treino antes do
          dinheiro de verdade.
        </p>
      </>
    ),
  },
  "sua-porta-de-entrada": {
    respostaRapida:
      "Pra operar na bolsa você precisa de conta numa corretora autorizada. Ela leva a sua ordem até a B3. Antes de abrir, confira se a empresa é registrada e se tem gente de verdade pra te atender.",
    faq: [
      {
        q: "Preciso depositar dinheiro logo que abrir a conta?",
        a: "Não precisa ter pressa. Abra a conta, conheça a plataforma e treine na Simulação antes de separar um valor.",
      },
      {
        q: "Já tenho conta na XP Investimentos. E agora?",
        a: "Entre pelo meu link da Itera do mesmo jeito. A equipe te mostra a opção que serve pro seu caso.",
      },
    ],
    corpo: (
      <>
        <p>
          Você não compra direto da bolsa. Quem leva a sua ordem até a B3 é a
          corretora. Ela é a sua porta de entrada, então escolha com calma.
        </p>
        <DefinitionBox termo="Corretora">
          Empresa autorizada a levar as suas ordens de compra e venda até a bolsa
          e a guardar o registro do que é seu.
        </DefinitionBox>
        <h2>Como reconhecer uma casa de confiança</h2>
        <ul className="list-disc">
          <li>
            A empresa aparece na consulta de participantes da{" "}
            <a href="https://www.gov.br/cvm/pt-br">CVM</a>, que fiscaliza o
            mercado.
          </li>
          <li>O dinheiro só sai da sua conta no banco pra uma conta no seu nome.</li>
          <li>Ninguém promete ganho certo pra você depositar.</li>
          <li>Quando você tem dúvida, uma pessoa responde.</li>
        </ul>
        <h2>Onde eu te recomendo abrir</h2>
        <p>
          Na <strong>Itera Investimentos</strong>, ligada à XP Investimentos.{" "}
          <strong>Eu sou sócio da Itera</strong>: indico a casa em que coloquei o
          meu nome.
        </p>
        <p>
          Abrindo pelo meu link, você também pode usar o TNT, a plataforma do
          módulo 3. Ele é exclusivo pra essas contas.
        </p>
        <h2>Passo a passo</h2>
        <ol className="list-decimal">
          <li>Separe um documento com foto e o celular.</li>
          <li>Toque no botão abaixo e escolha “Abrir minha conta”.</li>
          <li>Preencha seus dados com calma e espere a aprovação.</li>
          <li>Conta aprovada? Siga pra próxima aula, sem pressa de depositar.</li>
        </ol>
        <a
          href={linkItera(2)}
          target="_blank"
          rel="noopener"
          className="mt-6 w-full sm:w-auto inline-flex justify-center bg-evergreen !text-bone font-semibold text-[16px] px-7 py-4 rounded-lg !no-underline transition-colors hover:bg-evergreen-700"
        >
          Abrir minha conta na Itera
        </a>
      </>
    ),
  },
  "quanto-dinheiro-para-comecar": {
    respostaRapida:
      "Comece com zero, na simulação. Depois, separe só um valor que não faz falta e divida pelo que você aceita perder em cada trade. O resultado é o seu fôlego: quantos erros você aguenta enquanto aprende.",
    faq: [
      {
        q: "Existe um valor mínimo pra operar mini índice?",
        a: "Cada corretora pede uma garantia por contrato, e o valor muda de casa pra casa. Colocar só o mínimo deixa você com pouco espaço pra errar.",
      },
      {
        q: "Posso usar a reserva de emergência?",
        a: "Não use. Reserva, aluguel e contas da casa ficam fora do day trade.",
      },
    ],
    corpo: (
      <>
        <p>
          João separou R$ 100. Ana separou R$ 1.000. Os dois operam um contrato
          de mini índice e aceitam perder 100 pontos por trade, que são R$ 20.
        </p>
        <h2>Como fazer a conta do fôlego</h2>
        <p>
          Divida o valor separado pelo que você aceita perder em cada trade.
        </p>
        <table>
          <thead>
            <tr>
              <th>Quem</th>
              <th>Valor separado</th>
              <th>Perda por trade</th>
              <th>Fôlego</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>João</td>
              <td>R$ 100</td>
              <td>R$ 20</td>
              <td>5 erros</td>
            </tr>
            <tr>
              <td>Ana</td>
              <td>R$ 1.000</td>
              <td>R$ 20</td>
              <td>50 erros</td>
            </tr>
          </tbody>
        </table>
        <p>
          Mesmo mercado, mesmo trade. Ana tem dez vezes mais tempo pra
          melhorar. É só um exemplo de conta, antes dos custos.
        </p>
        <h2>De onde sai esse dinheiro</h2>
        <p>
          Faça um teste: se esse valor sumisse amanhã, a sua vida continuaria
          igual? Se a resposta for sim, ele serve pra aprender. Se for não,
          diminua o valor ou espere.
        </p>
        <h2>Dá pra perder mais do que coloquei?</h2>
        <p>
          Dá. Se o preço correr muito rápido contra você, a perda pode passar
          do valor que está na conta. Por isso o curso ensina proteção antes do
          dinheiro de verdade.
        </p>
      </>
    ),
  },
  "rotina-de-um-trader": {
    respostaRapida:
      "O dia de um trader tem três partes: 15 minutos de preparo antes das 9h, poucos trades durante o pregão, sempre com a saída marcada, e 5 minutos de anotação no fim.",
    faq: [
      {
        q: "Preciso ficar o dia todo na tela?",
        a: "Não. Uma ou duas horas por dia, sempre no mesmo horário, já servem pra aprender.",
      },
      {
        q: "Quantos trades por dia um iniciante deve fazer?",
        a: "Poucos. Se o preço não chegou onde o seu plano mandou, fique de fora.",
      },
    ],
    corpo: (
      <>
        <p>
          O mini índice abre às 9h. O trader começa um pouco antes, com o café
          na mão e o gráfico aberto.
        </p>
        <h2>Antes do pregão: 15 minutos</h2>
        <ol className="list-decimal">
          <li>
            <strong>Agenda.</strong> Veja se tem notícia grande hoje, como juros
            ou inflação, e anote o horário.
          </li>
          <li>
            <strong>Gráfico.</strong> Veja onde o preço parou ontem e pra que
            lado ele vem andando.
          </li>
          <li>
            <strong>Limite.</strong> Escreva quanto você aceita perder no dia.
            Chegou nesse número, acabou.
          </li>
        </ol>
        <h2>Durante: esperar faz parte</h2>
        <p>
          O trader passa boa parte do tempo esperando o preço chegar onde o
          plano mandou. Chegou? Entra, com a saída já marcada. Se o preço não
          vier, ele continua olhando.
        </p>
        <h2>Depois: três perguntas no caderno</h2>
        <ul className="list-disc">
          <li>Por que eu entrei?</li>
          <li>Eu segui o plano?</li>
          <li>O que eu faço melhor amanhã?</li>
        </ul>
        <p>
          Em um mês você tem perto de vinte pregões anotados e começa a
          enxergar o seu padrão. Aí fecha o computador e vai viver.
        </p>
      </>
    ),
  },
};
