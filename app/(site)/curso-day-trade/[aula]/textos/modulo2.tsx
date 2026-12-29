import DefinitionBox from "@/components/DefinitionBox";
import type { Textos } from "./tipos";

export const MODULO_2: Textos = {
  "mini-indice-para-iniciantes": {
    respostaRapida:
      "O mini índice (WIN) é um contrato da B3 que acompanha a expectativa pro Ibovespa. Cada ponto vale R$ 0,20 por contrato e o preço anda de 5 em 5 pontos, então o menor passo vale R$ 1.",
    faq: [
      {
        q: "O que significa WING27?",
        a: "WIN é o mini índice. A letra mostra o mês em que o contrato vence (G é fevereiro) e o número mostra o ano, 2027.",
      },
      {
        q: "De quanto em quanto tempo o mini índice vence?",
        a: "Mês sim, mês não: fevereiro, abril, junho, agosto, outubro e dezembro. Quando um contrato vence, você passa pro próximo.",
      },
    ],
    corpo: (
      <>
        <p>
          O Ibovespa é o termômetro da bolsa. Ele junta as ações mais negociadas
          do Brasil e mostra num número só se o conjunto subiu ou caiu. O mini
          índice é um contrato que acompanha esse termômetro.
        </p>
        <h2>Por que o mini índice sobe e desce tão rápido?</h2>
        <p>
          Porque muita gente compra e vende ao mesmo tempo. Notícia boa traz
          mais comprador, e o preço sobe até achar quem queira vender. Notícia
          ruim faz o contrário. Juros, inflação, petróleo e bolsa americana
          mexem com ele.
        </p>
        <h2>Quanto vale cada movimento</h2>
        <table>
          <thead>
            <tr>
              <th>O preço andou</th>
              <th>1 contrato</th>
              <th>2 contratos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>5 pontos</td>
              <td>R$ 1</td>
              <td>R$ 2</td>
            </tr>
            <tr>
              <td>100 pontos</td>
              <td>R$ 20</td>
              <td>R$ 40</td>
            </tr>
          </tbody>
        </table>
        <p>
          O valor é o mesmo pros dois lados: a favor você ganha, contra você
          perde.
        </p>
        <h2>Treino de hoje</h2>
        <p>
          Abra o gráfico, escolha um lado e acompanhe por cinco minutos, só
          olhando. Depois conte quantos pontos o preço andou.
        </p>
      </>
    ),
  },
  "mini-dolar-para-iniciantes": {
    respostaRapida:
      "O mini dólar (WDO) acompanha o preço do dólar no Brasil. Cada ponto vale R$ 10 por contrato e o preço anda de meio em meio ponto, então o menor passo vale R$ 5.",
    faq: [
      {
        q: "Mini índice ou mini dólar: qual é melhor pra começar?",
        a: "Escolha um só. Neste curso a gente usa o mini índice, porque o menor passo dele vale R$ 1, contra R$ 5 do mini dólar.",
      },
      {
        q: "Como leio o preço do mini dólar?",
        a: "5.500 na tela quer dizer que mil dólares custam R$ 5.500. Ou seja, o dólar está a R$ 5,50.",
      },
    ],
    corpo: (
      <>
        <p>
          Um ponto do mini dólar vale cinquenta vezes mais do que um ponto do
          mini índice. A conta continua simples.
        </p>
        <h2>Um exemplo com número</h2>
        <p>
          Você comprou um contrato em 5.500 e o preço foi a 5.505. São 5 pontos
          a R$ 10: R$ 50 a favor. Se caísse 5 pontos, seriam R$ 50 contra.
        </p>
        <h2>Índice e dólar lado a lado</h2>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Mini índice (WIN)</th>
              <th>Mini dólar (WDO)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Valor do ponto</td>
              <td>R$ 0,20</td>
              <td>R$ 10</td>
            </tr>
            <tr>
              <td>Menor passo</td>
              <td>5 pontos (R$ 1)</td>
              <td>0,5 ponto (R$ 5)</td>
            </tr>
            <tr>
              <td>Pra dar R$ 20</td>
              <td>100 pontos</td>
              <td>2 pontos</td>
            </tr>
            <tr>
              <td>Vencimento</td>
              <td>Mês sim, mês não</td>
              <td>Todo mês</td>
            </tr>
          </tbody>
        </table>
        <p>
          O dólar costuma andar bem menos pontos por dia. Por isso compare
          sempre em reais.
        </p>
      </>
    ),
  },
  "como-ler-grafico-de-candles": {
    respostaRapida:
      "Cada candle mostra quatro preços: abertura, fechamento, máxima e mínima. Verde quer dizer que o preço fechou acima de onde abriu. Vermelho, que fechou abaixo. O risquinho é o pavio e mostra até onde o preço foi.",
    faq: [
      {
        q: "Qual tempo de gráfico usar pra começar?",
        a: "O de 5 minutos. Ele dá tempo de pensar entre um candle e outro. No de 1 minuto tudo parece mais nervoso.",
      },
      {
        q: "O candle avisa o que vai acontecer?",
        a: "Ele conta o que já aconteceu. Você lê primeiro e decide depois, com stop marcado.",
      },
    ],
    corpo: (
      <>
        <p>
          O gráfico parece um monte de risquinho verde e vermelho. Cada um deles
          conta uma pequena disputa entre quem compra e quem vende.
        </p>
        <DefinitionBox termo="Candle">
          Barra que resume o preço em um período. No gráfico de 5 minutos, cada
          candle conta 5 minutos.
        </DefinitionBox>
        <h2>O que cada parte mostra</h2>
        <ul className="list-disc">
          <li>
            <strong>Corpo verde:</strong> fechou acima da abertura. O comprador
            ganhou.
          </li>
          <li>
            <strong>Corpo vermelho:</strong> fechou abaixo da abertura. O
            vendedor ganhou.
          </li>
          <li>
            <strong>Pavio:</strong> até onde o preço foi e não conseguiu ficar.
          </li>
        </ul>
        <h2>Como ler uma sequência</h2>
        <p>
          Vários verdes seguidos: o comprador está com força. Candles pequenos
          depois: a força diminuiu. Um pavio comprido embaixo: o preço tentou
          cair e o comprador apareceu.
        </p>
        <h2>Treino de hoje</h2>
        <p>
          Abra um gráfico de 5 minutos e fale em voz alta quem ganhou cada um
          dos últimos dez candles. Leva dois minutos e treina o olho.
        </p>
      </>
    ),
  },
  "melhor-horario-para-day-trade": {
    respostaRapida:
      "O mini índice costuma andar mais na abertura, às 9h, e perto da abertura da bolsa americana, às 10h30 ou 11h30 de Brasília, conforme a época do ano. No almoço ele costuma ficar de lado.",
    faq: [
      {
        q: "Trabalho o dia todo. Consigo aprender?",
        a: "Sim. Escolha uma janela curta que caiba na sua rotina ou treine à noite no replay, que aparece na aula 19.",
      },
      {
        q: "Vale operar em dia de notícia importante?",
        a: "Pra quem está começando, vale esperar a poeira baixar. Nessa hora o preço pode correr rápido demais.",
      },
    ],
    corpo: (
      <>
        <p>
          O mercado fica aberto o dia inteiro. Você escolhe só o pedaço que cabe
          na sua vida.
        </p>
        <h2>Como o pregão costuma se comportar</h2>
        <table>
          <thead>
            <tr>
              <th>Hora de Brasília</th>
              <th>O que costuma acontecer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>9h</td>
              <td>Abre o mini índice, com bastante movimento</td>
            </tr>
            <tr>
              <td>10h</td>
              <td>Abrem as ações na B3</td>
            </tr>
            <tr>
              <td>10h30 ou 11h30</td>
              <td>Abre a bolsa americana e o movimento volta</td>
            </tr>
            <tr>
              <td>Almoço</td>
              <td>Menos gente negociando, preço de lado</td>
            </tr>
          </tbody>
        </table>
        <h2>Monte a sua janela em três passos</h2>
        <ol className="list-decimal">
          <li>Escolha uma ou duas horas que cabem na sua rotina.</li>
          <li>Fique nesse horário por vinte pregões.</li>
          <li>Marque a hora de parar e feche a tela quando ela chegar.</li>
        </ol>
      </>
    ),
  },
};
