# Exemplo 2: comparação que pede uma escolha (👉)

**Configuração:** padrão (3 bullets, emoji automático).

**Pedido:** "Preciso escolher onde hospedar o site novo da agência: Vercel (plano Pro, US$ 20 por mês, sem manutenção) ou uma VPS na Hostinger (R$ 35 por mês, eu cuido de atualização e segurança). Compare as duas em detalhes, em vários parágrafos, e me diga o que eu preciso decidir."

**Por que este bloco:** a pessoa precisa decidir, então 👉 e a linha de ação em negrito antes dos bullets.

## Resposta

**Preço não decide sozinho. A pergunta principal é quem vai cuidar do servidor e em que o site vai ser feito.**

**Quanto cada um custa de verdade.** A Vercel cobra em dólar. Com o dólar perto de R$ 5,50 e o IOF do cartão internacional, os US$ 20 viram uns R$ 115 por mês. A VPS custa R$ 35, então a diferença fica perto de R$ 80 por mês, uns R$ 1.000 por ano. Confira dois pontos antes de comparar. Na Vercel, o Pro custa US$ 20 para cada pessoa que publica no projeto, e você paga a mais se o tráfego passar do que o plano inclui. Na Hostinger, o preço de entrada costuma pedir pagamento adiantado de vários meses e sobe na renovação.

**Vercel: você só cuida do site.** Você envia o código para o GitHub e o site entra no ar sozinho, com HTTPS automático. Cada mudança ganha um link de prévia para você aprovar antes de publicar. O site fica em servidores espalhados pelo mundo, incluindo São Paulo. Se um anúncio trouxer muito acesso de uma vez, ele aguenta sem você mexer em nada. Não existe sistema para atualizar nem servidor para proteger. Os limites: a Vercel não roda WordPress, não mantém programas ligados o tempo todo (robôs, n8n, tarefas longas) e não vem com banco de dados. Se precisar de banco, ele fica em outro serviço, como o Supabase. O plano gratuito proíbe uso comercial, então o site de uma agência precisa do Pro.

**VPS na Hostinger: mais liberdade, mais trabalho.** A VPS é um servidor inteiro, só seu. Nele você pode rodar WordPress, vários sites, banco de dados, n8n e robôs, tudo pelo mesmo preço, com opção de servidor no Brasil. Em troca, tudo fica por sua conta: atualizar o sistema, configurar o firewall, renovar o certificado de segurança, fazer backup e acompanhar se o site está no ar. Se o site for invadido ou cair de madrugada, quem resolve é você. Um plano de 1 processador dá conta de um site de apresentação, mas pode ficar lento num pico forte de acessos vindo de campanha.

**A conta do seu tempo.** Se a manutenção da VPS tomar 1 ou 2 horas suas por mês, a economia de R$ 80 provavelmente sai mais cara em horas. A VPS compensa quando o servidor vai servir para mais coisas além do site, porque aí o custo se divide entre todas elas. Se você já tem uma VPS ligada para outras coisas, dá para pôr o site nela sem custo novo. O lado ruim é que, se esse servidor tiver um problema, tudo o que está nele para junto.

**O que você precisa decidir:**

1. **Em que o site vai ser feito?** WordPress pede VPS. Site em Next.js, Astro ou HTML encaixa melhor na Vercel.
2. **Quem cuida do servidor?** Se ninguém vai ter um horário fixo por mês para atualização e backup, fique com a Vercel.
3. **O servidor vai rodar outras coisas?** Se vai rodar automações, robôs ou outros sites, a VPS se paga. Se é só o site, não vale o trabalho.

Minha leitura: se é só o site da agência, feito em código, vá de Vercel Pro. Se o site for WordPress ou você quiser juntar suas automações num servidor só, vá de VPS. Nesse caso, ligue o backup automático e reserve um horário fixo por semana para as atualizações.

> 👉 **Muito texto, nem vou ler:**
>
> **Para seguir, diga em que o site será feito e quem cuida do servidor.**
>
> - Vercel: cerca de R$ 115/mês, sem manutenção.
>
> - VPS: R$ 35/mês, atualização e backup por sua conta.
>
> - WordPress ou automações juntas: VPS. Só o site em código: Vercel.
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>
