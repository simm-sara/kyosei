# Site CrossFit Kyosei: pendências com o box

Site no ar: https://crossfitkyosei.com.br/

Pontos que ainda dependem do box. Enquanto não chegam as respostas, o site funciona sem eles: alguns itens foram retirados e outros aparecem como "em breve".

**Créditos:** a implementação das respostas abaixo, enviadas juntas, consome **1 crédito** do pacote de manutenção.

---

## 1. Parcerias e benefícios da matrícula
**Como está no site:** "Temos diversas parcerias para alunos, e em breve todas elas estarão aqui", com a faixa "Novidades em breve" e três categorias de exemplo (nutrição, fisioterapia, lojas e serviços).

Para cada parceiro, enviar:
- [ ] Nome do parceiro (clínica, profissional ou loja)
- [ ] Área (nutrição, fisioterapia, loja etc.)
- [ ] Benefício ou desconto (ex.: 15% na consulta)
- [ ] Como o aluno usa o benefício (apresenta algo, código, agenda pelo box?)
- [ ] Link do Instagram ou site do parceiro (opcional)
- [ ] O benefício vale também para quem treina pelo Wellhub ou Totalpass, ou só para matrícula direta?

## 2. Idade mínima para treinar
**Como está no site:** não aparece (nem no FAQ).

- [ ] Idade mínima para treinar no box
- [ ] Condições para menores de idade (autorização dos responsáveis, turmas específicas?)

## 3. Política de privacidade
**Como está no site:** texto atual, mantido. Explica que o site usa Google Analytics e Microsoft Clarity, só com o aceite do visitante.

- [ ] Revisar o texto e indicar o que precisa mudar
- [ ] Confirmar o e-mail de contato para dúvidas sobre dados (hoje: crossfitkyosei@gmail.com)

## 4. Armário (loja de peças)
**Como está no site:** página "Armário" com "O Armário online chega em breve" e o botão de WhatsApp para consultar peças.

- [ ] Querem manter essa página? (Vale a pena: muitos alunos querem comprar e não encontram os valores em lugar nenhum.)
- [ ] Se sim: fotos de cada peça, nome, tamanhos disponíveis e valor (opcional)

## 5. Agenda de eventos
**Como está no site:** página "Eventos" e bloco da home com "A agenda do box chega em breve" e link para o Instagram.

- [ ] Querem manter a agenda no site?
- [ ] Se sim: próximos eventos, clínicas e aulões (nome, data, horário e uma frase de descrição)
- [ ] Quem vai avisar os novos eventos para manter a agenda atualizada

---

## Já resolvido nesta versão
- Horário de funcionamento: segunda a sexta das 6h às 20h15, sábado das 9h às 12h e feriados com aulão às 9h30
- Wellhub a partir do plano Gold e Totalpass a partir do TP-4
- Agendamento pelo app Tecnofit (link do Linktree), com a orientação de chamar no WhatsApp em caso de dúvida
- Como chegar: em frente à entrada do estacionamento do Pão de Açúcar do Centro de Convivência; duas vagas na entrada do box e convênio com o estacionamento Natural Parking (R. Gen. Osório, 1865), em frente à "Bike and Fly"
- Fotos do box, inclusive as com crianças (liberadas)
- Textos de "Para quem é" e do hero revisados pelo Chiba
- Comunidade do WhatsApp sem link público (o convite é enviado aos alunos)
- Planos e valores publicados (tabela 2x/3x/ilimitado × mensal/trimestral/anual, drop in de R$ 40 e "compre 4 e ganhe 1"). Quem avisa quando os valores mudarem: a confirmar com o box
- Wellhub e Totalpass: reserva e check-in pelo app do próprio plano (o Tecnofit não fica ativo para alunos Pass)
- Textos de "Como funciona sua primeira aula", "O que esperar" e "Nosso time" revisados pelo box
- Papel da Iris (proprietária e responsável pelo relacionamento com os alunos) e Paulo Marco Chao (sócio investidor) no time da página Sobre
- Bio completa do Lucas Chiba, bio da Stella (dez/2026) e selos de certificação CrossFit (CF-L3 do Lucas, CF-L1 da Stella) na página Coaches
- Significado do nome Kyosei (共生, coexistência e convivência harmoniosa) e história do box na página Sobre
- Textos de "Como é a aula", "Comunidade", "Coaches" e "Como trabalhamos" revisados pelo box
- Boas práticas, FAQ, primeira aula e metodologia revisados e mantidos

## Dados técnicos (para quem mantém o site)
- Modo rascunho desligado em `src/data/site.json` (`"rascunho": false`)
- Planos e valores: `src/data/planos.json` (tabela e avulsos; o plano especial de R$ 300 foi retirado em dez/2026) · Parcerias: `src/data/beneficios.json` (`"emBreve": true` mostra a faixa) · Peças: `src/data/armario.json` · Eventos: `src/content/eventos/`
- Fotos: `public/fotos/` (lista em `public/fotos/LEIA-ME.md`)
