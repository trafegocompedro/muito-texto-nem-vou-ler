# Exemplo 2: comparação que pede uma escolha (👉)

**Configuração:** padrão (3 bullets, emoji automático).

**Pedido:** "Preciso escolher onde hospedar o site novo da agência: Vercel (plano Pro, US$ 20 por mês, sem manutenção) ou uma VPS na Hostinger (R$ 35 por mês, eu cuido de atualização e segurança). Compare as duas em detalhes, em vários parágrafos, e me diga o que eu preciso decidir."

**Por que este bloco:** a pessoa precisa decidir, então 👉 e a linha de ação em negrito antes dos bullets.

## Resposta

As duas servem para um site de agência. A diferença real está em quem faz o trabalho. Na Vercel você paga mais e não cuida de servidor. Na VPS você paga menos e passa a ser o responsável pelo servidor.

**Custo.** O plano Pro da Vercel custa US$ 20 por mês, cobrados em dólar no cartão. Com câmbio e IOF, isso dá entre R$ 100 e R$ 120 por mês, e o valor muda com o dólar. Esse preço cobre uma pessoa que publica. Cada pessoa a mais da equipe com acesso de edição custa outros US$ 20. O plano gratuito (Hobby) não serve, porque proíbe uso comercial. A VPS da Hostinger custa R$ 35 por mês, em real e sem variação de câmbio. Confira se esse preço exige contrato longo pago adiantado e quanto custa na renovação, porque a Hostinger costuma anunciar o valor promocional.

**Manutenção e segurança.** Na Vercel não há servidor para cuidar. Certificado SSL, atualizações, proteção contra ataques comuns e capacidade extra ficam por conta deles. Na VPS tudo isso fica com você: atualizar o sistema operacional, configurar o firewall, renovar o SSL, montar backup automático, vigiar o disco e agir se o site cair às 2 da manhã. Conte de 2 a 4 horas por mês quando tudo vai bem, e mais quando algo quebra. Se a sua hora vale R$ 100 ou mais, a economia de R$ 65 a R$ 85 por mês acaba na primeira hora de manutenção.

**Velocidade e picos de acesso.** A Vercel entrega o site por uma rede global que tem servidores no Brasil, e aguenta picos de acesso sem você fazer nada. Isso pesa para uma agência que roda tráfego pago: se uma campanha estourar, a página não cai. A VPS de entrada costuma ter 1 vCPU e poucos GB de memória. Isso basta para um site institucional, mas um pico forte pode deixar o site lento. A Hostinger tem datacenter no Brasil, então no dia a dia o site abre rápido para quem acessa daqui.

**Tecnologia e flexibilidade.** A Vercel foi feita para Next.js, React e sites estáticos. Você sobe o código no GitHub e ela publica sozinha. Cada alteração ganha um link de prévia, e voltar para a versão anterior leva um clique. A Vercel não hospeda WordPress. A VPS roda qualquer coisa na mesma máquina: WordPress, banco de dados, automações como o n8n, robôs e tarefas agendadas. Em troca, você mesmo monta o fluxo de publicação e o backup.

**Risco de conta inesperada.** Na VPS o preço é fixo. Na Vercel, quem passa da franquia de uso paga a mais. Um site de agência raramente chega perto desse limite, e dá para definir um teto de gasto no painel.

**O que você precisa decidir:**
1. Em que tecnologia o site novo é feito. Next.js ou site estático aponta para a Vercel. WordPress aponta para a VPS ou para uma hospedagem de WordPress gerenciada.
2. Quantas horas por mês você aceita dar à manutenção do servidor, e quanto vale cada uma dessas horas.
3. Se quer rodar outros serviços no mesmo lugar, como automações, robôs ou banco de dados. Se quiser, a VPS fica mais vantajosa.

A minha recomendação depende da primeira pergunta. Se o site é Next.js ou estático e o servidor vai hospedar só ele, fique com a Vercel. A diferença de R$ 65 a R$ 85 por mês compra tranquilidade e segura os picos das campanhas. Se o site é WordPress ou você precisa de outros serviços junto, vá de VPS e reserve um horário fixo no mês para a manutenção.

> 👉 **Muito texto, nem vou ler:**
> **Para seguir, defina a tecnologia do site e o tempo para manutenção.**
> - Vercel: R$ 100 a 120/mês, sem manutenção.
> - VPS: R$ 35/mês, com atualização e segurança por sua conta.
> - WordPress ou outros serviços no servidor pedem a VPS.
>
> <sub>desenvolvido por pedro@trafegocompedro.com.br</sub>
