# Site CrossFit Kyosei: pendências com o box

Site no ar: https://simm-sara.github.io/kyosei/

Pontos que ainda dependem do box. Enquanto não chegam as respostas, o site funciona sem eles: alguns itens foram retirados e outros aparecem como "em breve".

**Créditos:** a implementação das respostas abaixo, enviadas juntas, consome **1 crédito** do pacote de manutenção. A bio do Lucas (item 4) não tem custo.

---

## 1. Planos e valores
**Como está no site:** sem valores. Os botões levam para o WhatsApp ("Consultar planos e valores").

Para publicar, enviar:
- [ ] Nome de cada plano (ex.: mensal, trimestral, semestral, por frequência semanal)
- [ ] O que cada plano inclui (frequência, horários)
- [ ] Valor de cada plano e forma de pagamento
- [ ] Algum plano em destaque ("mais escolhido")?
- [ ] Quem avisa quando os valores mudarem, para o site não ficar desatualizado

> Também é possível manter como está (valores só pelo WhatsApp). Nesse caso, basta confirmar.

## 2. Parcerias e benefícios da matrícula
**Como está no site:** "Temos diversas parcerias para alunos, e em breve todas elas estarão aqui", com a faixa "Novidades em breve" e três categorias de exemplo (nutrição, fisioterapia, lojas e serviços).

Para cada parceiro, enviar:
- [ ] Nome do parceiro (clínica, profissional ou loja)
- [ ] Área (nutrição, fisioterapia, loja etc.)
- [ ] Benefício ou desconto (ex.: 15% na consulta)
- [ ] Como o aluno usa o benefício (apresenta algo, código, agenda pelo box?)
- [ ] Link do Instagram ou site do parceiro (opcional)
- [ ] O benefício vale também para quem treina pelo Wellhub ou Totalpass, ou só para matrícula direta?

## 3. Iris Pucci Chiba
**Como está no site:** "Iris Pucci Chiba, sócia do CrossFit Kyosei" (página Sobre).

- [ ] Papel da Iris no box (ex.: gestão, financeiro, atendimento)
- [ ] Um texto curto de apresentação, em tom profissional (2 a 3 linhas)
- [ ] Formação ou experiência que queiram destacar (opcional)
- [ ] Foto individual (opcional)

## 4. Bio do Lucas Chiba (sem custo de crédito)
**Como está no site:** texto atual, mantido. A bio completa entra quando chegar o CV.

- [ ] CV ou texto com formação, tempo de coach, certificações e trajetória

## 5. Idade mínima para treinar
**Como está no site:** não aparece (nem no FAQ).

- [ ] Idade mínima para treinar no box
- [ ] Condições para menores de idade (autorização dos responsáveis, turmas específicas?)

## 6. Significado do nome "Kyosei"
**Como está no site:** retirado.

- [ ] O que "Kyosei" significa para o box e por que escolheram o nome
- [ ] Confirmar o kanji (共生) e a tradução "viver e trabalhar juntos pelo bem comum", se for essa a intenção

## 7. História do box
**Como está no site:** retirada.

- [ ] Como e por que o Kyosei nasceu (algumas linhas)
- [ ] Marcos que queiram contar (inauguração, primeira turma, conquistas)

## 8. Política de privacidade
**Como está no site:** texto atual, mantido. Explica que o site usa Google Analytics e Microsoft Clarity, só com o aceite do visitante.

- [ ] Revisar o texto e indicar o que precisa mudar
- [ ] Confirmar o e-mail de contato para dúvidas sobre dados (hoje: crossfitkyosei@gmail.com)

## 9. Armário (loja de peças)
**Como está no site:** página "Armário" com "O Armário online chega em breve" e o botão de WhatsApp para consultar peças.

- [ ] Querem manter essa página? (Vale a pena: muitos alunos querem comprar e não encontram os valores em lugar nenhum.)
- [ ] Se sim: fotos de cada peça, nome, tamanhos disponíveis e valor (opcional)

## 10. Agenda de eventos
**Como está no site:** página "Eventos" e bloco da home com "A agenda do box chega em breve" e link para o Instagram.

- [ ] Querem manter a agenda no site?
- [ ] Se sim: próximos eventos, clínicas e aulões (nome, data, horário e uma frase de descrição)
- [ ] Quem vai avisar os novos eventos para manter a agenda atualizada

---

## Já resolvido nesta versão
- Horário de funcionamento: segunda a sexta das 6h às 20h15, sábado das 9h às 12h e feriados com aulão às 9h30
- Wellhub a partir do plano Gold e Totalpass a partir do TP-4
- Agendamento pelo app Tecnofit (link do Linktree), com a orientação de chamar no WhatsApp em caso de dúvida
- Como chegar: em frente à entrada do estacionamento do Pão de Açúcar do Centro de Convivência; duas vagas na frente do box e estacionamento pago na mesma calçada
- Fotos do box, inclusive as com crianças (liberadas)
- Textos de "Para quem é" e do hero revisados pelo Chiba
- Comunidade do WhatsApp sem link público (o convite é enviado aos alunos)
- Boas práticas, FAQ, primeira aula e metodologia revisados e mantidos

## Dados técnicos (para quem mantém o site)
- Modo rascunho desligado em `src/data/site.json` (`"rascunho": false`)
- Planos: `src/data/planos.json` · Parcerias: `src/data/beneficios.json` (`"emBreve": true` mostra a faixa) · Peças: `src/data/armario.json` · Eventos: `src/content/eventos/`
- Fotos: `public/fotos/` (lista em `public/fotos/LEIA-ME.md`)
