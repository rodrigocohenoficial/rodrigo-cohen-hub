import DefinitionBox from "@/components/DefinitionBox";
import { LINK_TNT, linkItera } from "@/lib/curso";
import type { Textos } from "./tipos";

const BOTAO =
  "mt-6 mr-3 w-full sm:w-auto inline-flex justify-center bg-evergreen !text-bone font-semibold text-[16px] px-7 py-4 rounded-lg !no-underline transition-colors hover:bg-evergreen-700";

export const MODULO_3: Textos = {
  "instalar-o-tnt": {
    respostaRapida:
      "Você instala dois programas uma vez só: o MetaTrader 5, que leva a sua ordem até a corretora, e o TNT, a tela onde você vê o gráfico e clica. Leva uns 15 minutos num computador com Windows 10 ou 11.",
    faq: [
      {
        q: "Funciona no celular ou no Mac?",
        a: "O TNT precisa de um computador com Windows 10 ou 11. As aulas você assiste em qualquer aparelho.",
      },
      {
        q: "Quem pode usar o TNT?",
        a: "Quem tem conta da XP Investimentos aberta pela Itera Investimentos pelo meu link. Eu sou sócio da Itera.",
      },
      {
        q: "O TNT é a mesma coisa que o Profit?",
        a: "São plataformas diferentes. O Profit é da Nelogica. O TNT é da Trader Nation, empresa que eu fundei, e junta gráfico, boleta, simulação, trava de perda do dia, replay, diário e a minha sala ao vivo na mesma tela.",
      },
    ],
    corpo: (
      <>
        <p>
          A sua conta fica na XP Investimentos. O MetaTrader 5 leva a ordem até
          lá. O TNT é a tela em que você trabalha.
        </p>
        <h2>Primeiro, o MetaTrader 5 de treino</h2>
        <ol className="list-decimal">
          <li>
            No site da XP Investimentos, entre em Produtos, Plataformas e
            serviços, aba Automações.
          </li>
          <li>
            Escolha o <strong>MetaTrader 5 Simulador</strong> e clique em
            Contratar. É grátis.
          </li>
          <li>Espere o e-mail com login, senha e servidor.</li>
          <li>
            Baixe e instale o programa. Clique em Contas com o botão direito e
            em Abrir uma conta.
          </li>
          <li>Escolha XP Investimentos e digite os dados do e-mail.</li>
          <li>Confira se o botão Algotrading está verde.</li>
        </ol>
        <h2>Depois, o TNT</h2>
        <ol className="list-decimal">
          <li>Baixe pela página de instalação, extraia a pasta e abra.</li>
          <li>Preencha o cadastro e espere a liberação do seu acesso.</li>
          <li>Veja a luz do MT5 no topo. Ficou verde? Está ligado.</li>
        </ol>
        <a href={LINK_TNT} target="_blank" rel="noopener" className={BOTAO}>
          Baixar o TNT
        </a>
        <p>
          Ainda não abriu a conta?{" "}
          <a href={linkItera(9)} target="_blank" rel="noopener">
            Abra pelo link da Itera
          </a>{" "}
          e volte pra esta aula.
        </p>
      </>
    ),
  },
  "montar-tela-de-trader": {
    respostaRapida:
      "Uma tela boa pra começar tem quatro coisas: o ativo (mini índice), o gráfico de 5 minutos, uma média móvel de 20 e a boleta em Simulação.",
    faq: [
      {
        q: "Quantos indicadores eu preciso?",
        a: "Um: a média de 20. Com ela você já enxerga pra que lado o preço está andando.",
      },
      {
        q: "O que quer dizer “vigente” do lado do ativo?",
        a: "É o contrato do mini índice que está valendo agora.",
      },
    ],
    corpo: (
      <>
        <p>
          Tela cheia de linha e número atrapalha quem está começando. A sua
          fica pronta em dois minutos.
        </p>
        <ol className="list-decimal">
          <li>
            <strong>Ativo:</strong> escolha o mini índice, que começa com WIN.
          </li>
          <li>
            <strong>Tempo:</strong> clique em 5m. Cada candle passa a contar 5
            minutos.
          </li>
          <li>
            <strong>Média:</strong> abra os indicadores, escolha adicionar média
            móvel e deixe 20.
          </li>
          <li>
            <strong>Boleta:</strong> no painel da direita, clique em Simulação.
          </li>
        </ol>
        <DefinitionBox termo="Média móvel de 20">
          Linha com o preço médio dos últimos 20 candles. Preço acima dela
          mostra comprador mais forte. Abaixo, vendedor mais forte.
        </DefinitionBox>
        <h2>O que muda na Simulação</h2>
        <p>
          O preço é o do mercado e o dinheiro é de mentira. Nenhuma ordem vai
          pra corretora.
        </p>
      </>
    ),
  },
  "como-comprar-e-vender-mini-indice": {
    respostaRapida:
      "Na boleta, o botão verde compra na hora, o vermelho vende na hora e o Zerar fecha tudo. Coloque um contrato, confira se está em Simulação e clique.",
    faq: [
      {
        q: "Qual a diferença entre ordem a mercado e ordem limite?",
        a: "A ordem a mercado sai agora, no preço da tela. A limite fica esperando no preço que você escolheu e só é executada se o mercado chegar lá.",
      },
      {
        q: "O que é zerar a posição?",
        a: "É sair da operação. Se você comprou um contrato, zerar vende esse contrato.",
      },
    ],
    corpo: (
      <>
        <p>
          Hoje você compra e vende pela primeira vez, com preço de mercado e
          dinheiro de mentira.
        </p>
        <h2>Os três botões</h2>
        <ul className="list-disc">
          <li>
            <strong>C Mercado (verde):</strong> compra na hora.
          </li>
          <li>
            <strong>V Mercado (vermelho):</strong> vende na hora.
          </li>
          <li>
            <strong>Zerar:</strong> fecha a operação.
          </li>
        </ul>
        <h2>O que acontece depois do clique</h2>
        <p>
          Aparece uma linha no gráfico com o seu preço. O resultado anda junto:
          verde quando está a favor, vermelho quando está contra. Clicou em
          Zerar, o valor vai pro resultado do dia.
        </p>
        <h2>Treino de hoje</h2>
        <p>
          Faça cinco operações na Simulação: compre, olhe o resultado andar e
          zere. O placar fica pra depois. Primeiro a mão aprende o caminho dos
          botões.
        </p>
      </>
    ),
  },
  "stop-e-alvo": {
    respostaRapida:
      "O alvo é o preço em que você sai com ganho. O stop é o preço em que você sai com uma perda pequena. As duas ordens ficam armadas junto com a entrada: quando uma é executada, a outra é cancelada.",
    faq: [
      {
        q: "O stop garante a perda exata?",
        a: "Ele limita, mas em mercado muito rápido a saída pode acontecer num preço um pouco pior do que o marcado.",
      },
      {
        q: "Qual stop usar no mini índice?",
        a: "Depende do gráfico e do seu bolso. O curso usa 100 pontos de stop e 200 de alvo como exemplo pra treinar.",
      },
    ],
    corpo: (
      <>
        <p>
          Com stop e alvo, você sabe quanto arrisca e quanto busca antes de
          clicar.
        </p>
        <h2>Como montar no TNT</h2>
        <ol className="list-decimal">
          <li>Na boleta, clique no botão de mais ao lado de Estratégia.</li>
          <li>Dê o nome “Meu plano”.</li>
          <li>No campo Loss, coloque 100 pontos.</li>
          <li>No campo Gain, coloque 200 pontos.</li>
          <li>Clique em Salvar.</li>
        </ol>
        <h2>Quanto isso dá em dinheiro</h2>
        <p>
          Com um contrato de mini índice, você arrisca R$ 20 pra buscar R$ 40,
          antes dos custos. O alvo vale o dobro do risco.
        </p>
        <h2>E quando bater no stop?</h2>
        <p>
          Vai acontecer, com todo mundo. São os R$ 20 que você já tinha aceitado
          perder. A próxima operação começa do mesmo jeito.
        </p>
      </>
    ),
  },
};
