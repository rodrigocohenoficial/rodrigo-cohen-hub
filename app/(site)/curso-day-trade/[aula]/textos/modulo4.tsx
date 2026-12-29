import Link from "next/link";
import type { Textos } from "./tipos";

export const MODULO_4: Textos = {
  "quanto-arriscar-por-trade": {
    respostaRapida:
      "Arrisque no máximo 2% do dinheiro separado em cada operação. Com R$ 1.000, são R$ 20. Se está começando, 1% é ainda mais leve.",
    faq: [
      {
        q: "Por que 2% e não 10%?",
        a: "Com 2%, dez erros seguidos tiram cerca de 20% da conta e você continua no jogo. Com 10%, os mesmos dez erros acabam com o dinheiro.",
      },
      {
        q: "Os 2% são sobre qual valor?",
        a: "Sobre o valor que você separou pro day trade, e só ele. O resto do seu dinheiro fica de fora da conta.",
      },
    ],
    corpo: (
      <>
        <p>
          Todo trader que dura tem um número: quanto ele aceita perder em cada
          operação.
        </p>
        <h2>Como achar o seu número</h2>
        <p>
          Pegue o valor separado, divida por 100 e multiplique por 2. Ana tem R$
          1.000. O número dela é R$ 20.
        </p>
        <h2>O que esse número faz por você</h2>
        <p>
          Ana errou dez vezes seguidas e perdeu R$ 200. Sobraram R$ 800 e ela
          continua aprendendo. João arriscava 20% do dinheiro em cada trade. Com
          cinco erros, acabou.
        </p>
        <h2>Quanto preciso ganhar pra voltar ao zero a zero?</h2>
        <table>
          <thead>
            <tr>
              <th>A conta caiu</th>
              <th>Precisa subir pra empatar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>10%</td>
              <td>11%</td>
            </tr>
            <tr>
              <td>50%</td>
              <td>100%</td>
            </tr>
          </tbody>
        </table>
        <p>
          Queda pequena se recupera. Por isso o profissional protege a conta
          primeiro.
        </p>
      </>
    ),
  },
  "quantos-contratos-operar": {
    respostaRapida:
      "Divida o valor que você aceita perder pelo custo do seu stop. Se o seu número é R$ 60 e o stop de 100 pontos custa R$ 20 por contrato, são 3 contratos.",
    faq: [
      {
        q: "E se a conta der menos de um contrato?",
        a: "Você fica de fora dessa operação. O stop está grande demais pro seu número.",
      },
      {
        q: "A corretora liberou 20 contratos. Posso usar?",
        a: "Esse é o limite da corretora. Quem define a sua mão é o seu número.",
      },
    ],
    corpo: (
      <>
        <p>
          Essa conta leva dez segundos e vale pra toda operação, antes do
          clique.
        </p>
        <h2>Primeiro, quanto custa o stop</h2>
        <p>
          No mini índice, cada ponto vale R$ 0,20. Stop de 100 pontos custa R$
          20 por contrato. Stop de 150 pontos custa R$ 30.
        </p>
        <h2>Depois, divida</h2>
        <table>
          <thead>
            <tr>
              <th>Seu número</th>
              <th>Stop</th>
              <th>Custo do stop</th>
              <th>Contratos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>R$ 20</td>
              <td>100 pontos</td>
              <td>R$ 20</td>
              <td>1</td>
            </tr>
            <tr>
              <td>R$ 60</td>
              <td>100 pontos</td>
              <td>R$ 20</td>
              <td>3</td>
            </tr>
            <tr>
              <td>R$ 60</td>
              <td>150 pontos</td>
              <td>R$ 30</td>
              <td>2</td>
            </tr>
          </tbody>
        </table>
        <p>
          Stop maior pede mão menor. O risco em reais continua o mesmo. Quer
          fazer a conta com os seus valores? Use a{" "}
          <Link href="/ferramentas/position-sizing">calculadora de contratos</Link>.
        </p>
      </>
    ),
  },
  "limite-de-perda-diaria": {
    respostaRapida:
      "Defina quanto você aceita perder e quanto quer ganhar no dia, e deixe a plataforma travar a boleta quando chegar lá. Um limite simples pra começar: três operações com o seu risco.",
    faq: [
      {
        q: "A trava funciona na Simulação do TNT?",
        a: "Ela funciona na conta ligada ao MetaTrader, de treino ou real. No botão Simulação, a trava não age.",
      },
      {
        q: "Se a boleta travar, consigo sair de uma operação aberta?",
        a: "Sim. A trava segura as entradas novas. Sair fica sempre liberado.",
      },
    ],
    corpo: (
      <>
        <p>
          Sabe o dia em que você estava ganhando e devolveu tudo? A trava do dia
          existe pra isso.
        </p>
        <h2>Como ligar no TNT</h2>
        <ol className="list-decimal">
          <li>Abra Ferramentas e clique em Gestão de risco.</li>
          <li>
            Preencha a perda máxima do dia. Quem arrisca R$ 20 por operação pode
            usar R$ 60, que são três operações.
          </li>
          <li>Preencha a meta de ganho. Na aula o exemplo é R$ 80.</li>
          <li>
            Marque “Bateu a perda ou a meta, travar a boleta até amanhã”.
          </li>
          <li>Marque “Só operar com stop”.</li>
          <li>Ligue a pausa de 30 minutos depois de duas perdas seguidas.</li>
          <li>Clique em Salvar.</li>
        </ol>
        <h2>E se eu quiser aumentar o limite no meio do dia?</h2>
        <p>
          Só vale amanhã. Diminuir vale na hora. Assim, no calor do momento,
          você não afrouxa a própria regra.
        </p>
      </>
    ),
  },
  "controle-emocional-no-day-trade": {
    respostaRapida:
      "Medo, pressa e euforia aparecem pra todo mundo. O que ajuda é ter a resposta escrita antes: risco que cabe no bolso contra o medo, esperar o candle fechar contra a pressa e mesma mão contra a euforia.",
    faq: [
      {
        q: "Como parar de entrar atrasado no movimento?",
        a: "Tire a mão do mouse e espere o próximo candle fechar. Se o preço voltar ao seu plano, você entra. Se não voltar, amanhã tem outro pregão.",
      },
      {
        q: "Ganhei três seguidas. Posso dobrar a mão?",
        a: "Mantenha a mão e o plano até o fim do dia. Aumentar depois de uma sequência boa costuma devolver o ganho.",
      },
    ],
    corpo: (
      <>
        <p>
          Estou no mercado desde 2000. A técnica abre a porta. A cabeça é o que
          faz você ficar.
        </p>
        <h2>O medo: o dedo travou</h2>
        <p>
          Olhe o seu papel. Um contrato, stop armado, R$ 20 de risco. Se esse
          valor cabe no seu bolso, você pode clicar tranquilo.
        </p>
        <h2>A pressa: o mercado disparou sem você</h2>
        <p>
          Espere o próximo candle fechar. O mercado abre de novo amanhã, e o seu
          dinheiro precisa estar lá pra aproveitar.
        </p>
        <h2>A euforia: tudo está dando certo</h2>
        <p>
          Mesma mão, mesmo plano. Bateu a meta? Desligue a tela, busque o filho
          na escola, jante com a família. O dia já foi bom.
        </p>
        <h2>Treino de hoje</h2>
        <p>
          Escreva as três respostas no mesmo papel do seu número e deixe do lado
          do computador.
        </p>
      </>
    ),
  },
};
