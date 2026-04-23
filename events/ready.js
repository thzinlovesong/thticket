module.exports = {
    name: 'ready',
    once: true,
    async execute(client) {

        // ===== STATUS =====
        const storage = require('../utils/storage');
        let statusText = storage.loadCustomDescription();

        if (!statusText) {
            statusText = "🎫 Criado por Thedevs - Sistema de Tickets Discord";
        }

        try {
            await client.user.setPresence({
                activities: [{
                    name: statusText,
                    type: 0
                }]
            });
            console.log('✅ Status inicializado');
        } catch (error) {
            console.error('⚠️ Erro ao definir status:', error.message);
        }

        console.log(`✅ Bot conectado como ${client.user.tag}!`);
        console.log(`📊 Servidores: ${client.guilds.cache.size}`);
        console.log(`👥 Usuários: ${client.users.cache.size}`);

        // ===== REGISTRO DE SLASH COMMANDS =====
        const { REST, Routes } = require('discord.js');
        const fs = require('fs');
        const path = require('path');

        const commands = [];
        const commandsPath = path.join(__dirname, '../commands');
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

        for (const file of commandFiles) {
            const command = require(`../commands/${file}`);
            commands.push(command.data.toJSON());
        }

        // 👇 TOKEN CORRETO AQUI
        const rest = new REST({ version: '10' })
            .setToken(process.env.DISCORD_TOKEN);

        try {
            console.log('🔄 Registrando comandos slash...');

            await rest.put(
                Routes.applicationCommands(client.user.id),
                { body: commands }
            );

            console.log('✅ Comandos slash registrados com sucesso!');
        } catch (error) {
            console.error('❌ Erro ao registrar comandos:', error);
        }
    }
};