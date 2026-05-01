require('dotenv').config();
const {
  Client,
  GatewayIntentBits,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder,
  EmbedBuilder,
  Events,
  ChannelType,
  PermissionsBitField
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});


// 🚀 PAINEL AUTOMÁTICO AO LIGAR
client.once(Events.ClientReady, async (client) => {
  console.log(`🔥 Nexcord ativo como ${client.user.tag}`);

  const channelId = '1452754872435998815';
  const channel = await client.channels.fetch(channelId);

  const embed = new EmbedBuilder()
    .setImage('https://media.discordapp.net/attachments/1452754872435998815/1498832445041283092/c52c82f0-8cfa-483e-b8e0-15196ae41eb9.png?ex=69f4923d&is=69f340bd&hm=b49ee8136a98e7ad34a3ccccc71cbec8231000da65b9b28c30c43fc628ebf3c1&format=webp&quality=lossless&width=550&height=220&')
    .setDescription(`


          # NEXCORD • Sistema Profissional

Quer transformar seu servidor em algo profissional?
Você está no lugar certo.

* O que você recebe:

> • Estrutura organizada e profissional
> • Bots configurados e automação
> • Sistema pronto para crescer e monetizar


* Por que escolher a Nexcord?

> • Entrega rápida (até 24h)
> • Atendimento direto e eficiente
> • Padrão profissional real


Aproveite essa oportunidade e faça sua compra com facilidade. Estamos aqui para ajudar vocês!
 `)
 .setFooter({
  text: '© 2026 Nexcord • Todos os direitos reservados',
  iconURL: 'https://cdn.discordapp.com/attachments/1452754872435998815/1499521670296240228/ChatGPT_Image_19_de_abr._de_2026_03_12_16.png?ex=69f519e1&is=69f3c861&hm=74d152b831d2ff1e73a5031e25f2e8b9bf483717498c7e8305cdab2b9cc8728f&'
})
    .setColor('#000000');

  const row = new ActionRowBuilder().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId('select_plano')
      .setPlaceholder('Selecione seu plano')
      .addOptions([
        { label: 'BÁSICO — R$30', value: 'buy_30' },
        { label: 'INTERMEDIÁRIO — R$60', value: 'buy_60' },
        { label: 'PROFISSIONAL — R$100', value: 'buy_100' }
      ])
  );

  const suporteRow = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('suporte')
      .setLabel('Suporte')
      .setStyle(ButtonStyle.Success)
  );

  await channel.send({
    embeds: [embed],
    components: [row, suporteRow]
  });
});


// 🔥 INTERAÇÕES (MENU + BOTÕES)
client.on(Events.InteractionCreate, async interaction => {

  // 🔹 MENU
  if (interaction.isStringSelectMenu()) {

    const value = interaction.values[0];

    let plano = '';
    let link = '';

    if (value === 'buy_30') {
      plano = 'Essencial — R$30';
      link = 'b973c4ae-9fd3-4b6f-aed6-c32d979330ac';
    }

    if (value === 'buy_60') {
      plano = 'Intermediário — R$60';
      link = 'b973c4ae-9fd3-4b6f-aed6-c32d979330ac';
    }

    if (value === 'buy_100') {
      plano = 'Profissional — R$100';
      link = 'b973c4ae-9fd3-4b6f-aed6-c32d979330ac';
    }

    const channel = await interaction.guild.channels.create({
      name: `compra-${interaction.user.username}`,
      type: ChannelType.GuildText,
      permissionOverwrites: [
        {
          id: interaction.guild.id,
          deny: [PermissionsBitField.Flags.ViewChannel]
        },
        {
          id: interaction.user.id,
          allow: [PermissionsBitField.Flags.ViewChannel]
        }
      ]
    });

    const embed = new EmbedBuilder()
      .setTitle('FINALIZAR COMPRA')
      .setDescription(`
# NEXCORD • PAGAMENTO

PLANO:
${plano}

MÉTODO:
Pix

CHAVE:
\`${link}\`

STATUS:
Aguardando pagamento...

Envie o comprovante neste canal.
      `)
      .setColor('#000000');

    await channel.send({ embeds: [embed] });

    await interaction.reply({
      content: `✅ Ticket criado: ${channel}`,
      ephemeral: true
    });
  }

   // 🔹 BOTÃO SUPORTE
  if (interaction.isButton()) {

    if (interaction.customId === 'suporte') {

      const channel = await interaction.guild.channels.create({
        name: `suporte-${interaction.user.username}`,
        type: ChannelType.GuildText,
        permissionOverwrites: [
          {
            id: interaction.guild.id,
            deny: [PermissionsBitField.Flags.ViewChannel]
          },
          {
            id: interaction.user.id,
            allow: [PermissionsBitField.Flags.ViewChannel]
          }
        ]
      });

      await channel.send(`Seu ticket foi criado com sucesso 🎫  
Descreva seu problema com o máximo de detalhes possível. ${interaction.user}`);

      await interaction.reply({
        content: 'Suporte criado!',
        ephemeral: true
      });
    }
  }

});

client.login(process.env.TOKEN);

// 🌐 SERVIDOR WEB (Render precisa disso)
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Bot Nexcord online!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🌍 Servidor web rodando na porta ${PORT}`);
});

client.login(process.env.TOKEN);