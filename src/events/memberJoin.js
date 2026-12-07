const { Events } = require('discord.js');
const { sendLog } = require('../logging/logger');

module.exports = (client) => {
    client.on(Events.GuildMemberAdd, async (member) => {
        try {
            const accountAge = Date.now() - member.user.createdTimestamp;

            const accountAgeDays = Math.floor(
                accountAge / (1000 * 60 * 60 * 24)
            );

            let riskScore = 0;
            const reasons = [];

            // Account age assessment
            if (accountAgeDays < 7) {
                riskScore += 50;
                reasons.push('Account younger than 7 days');
            } else if (accountAgeDays < 30) {
                riskScore += 25;
                reasons.push('Account younger than 30 days');
            }

            const riskLevel =
                riskScore >= 50 ? 'HIGH' :
                riskScore >= 25 ? 'MEDIUM' : 'LOW';

            const report = [
                `**Member:** ${member.user.tag}`,
                `**User ID:** ${member.id}`,
                `**Server:** ${member.guild.name}`,
                `**Account Age:** ${accountAgeDays} days`,
                `**Risk Score:** ${riskScore}/100`,
                `**Risk Level:** ${riskLevel}`,
                `**Detection:** ${reasons.join(', ') || 'No suspicious indicators'}`,
                `**Action:** No automatic punishment`,
                `**Status:** ${riskScore >= 25 ? 'Flagged for review' : 'Monitored'}`
            ].join('\n');

            // Log every new member
            await sendLog(
                client,
                'memberJoin',
                'NEW MEMBER JOINED',
                report,
                0xDDAF53
            );

            // Log suspicious accounts
            if (riskScore >= 25) {
                await sendLog(
                    client,
                    'suspiciousAccounts',
                    'SUSPICIOUS ACCOUNT DETECTED',
                    report,
                    0xFFA500
                );
            }

            // High-risk security alert
            if (riskScore >= 50) {
                await sendLog(
                    client,
                    'securityAlerts',
                    'HIGH RISK ACCOUNT ALERT',
                    report,
                    0xFF0000
                );
            }

        } catch (error) {
            console.error('Member monitoring error:', error);
        }
    });
};
