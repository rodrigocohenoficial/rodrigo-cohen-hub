import type { ReactNode } from "react";
import DefinitionBox from "@/components/DefinitionBox";
import { LINK_ITERA_CURSO } from "@/lib/curso";

// Texto de cada aula. A chave é o slug em lib/curso.ts.
export const CONTEUDO: Record<
  string,
  { respostaRapida: string; faq: { q: string; a: string }[]; corpo: ReactNode }
> = {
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
          depois. Vendeu a 130.000 pontos e recomprou a 129.800? São 200 pontos a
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
          Na <strong>Itera Investimentos</strong>, ligada à XP Investimentos. E
          vou ser transparente: <strong>eu sou sócio da Itera</strong>. Indico a
          casa em que coloquei o meu nome, e ganho quando você abre conta por lá.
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
          href={LINK_ITERA_CURSO}
          target="_blank"
          rel="noopener"
          className="mt-6 w-full sm:w-auto inline-flex justify-center bg-evergreen !text-bone font-semibold text-[16px] px-7 py-4 rounded-lg !no-underline transition-colors hover:bg-evergreen-700"
        >
          Abrir minha conta na Itera
        </a>
      </>
    ),
  },
};
