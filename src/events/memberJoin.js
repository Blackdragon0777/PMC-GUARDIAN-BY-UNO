const { Events } = require('discord.js');
const { sendLog } = require('../logging/logger');
const { analyzeAccount } = require('../security/altDetection');

module.exports = (client) => {
    client.on(Events.GuildMemberAdd, async (member) => {
        try {
            const result = analyzeAccount(member);

            const report = [
                `**Member:** ${member.user.tag}`,
                `**User ID:** ${member.id}`,
                `**Server:** ${member.guild.name}`,
                `**Account Age:** ${result.accountAgeDays} days`,
                `**Risk Score:** ${result.riskScore}/100`,
                `**Risk Level:** ${result.riskLevel}`,
                `**Indicators:** ${result.indicators.join(', ') || 'None'}`,
                `**Action:** No automatic punishment`,
                `**Status:** ${result.requiresReview ? 'Flagged for review' : 'Monitored'}`
            ].join('\n');

            // Log every new member
            await sendLog(
                client,
                'memberJoin',
                'NEW MEMBER JOINED',
                report
            );

            // Log suspicious accounts
            if (result.requiresReview) {
                await sendLog(
                    client,
                    'suspiciousAccounts',
                    'SUSPICIOUS ACCOUNT DETECTED',
                    report,
                    0xFFA500
                );

                await sendLog(
                    client,
                    'altDetection',
                    'ALTERNATIVE ACCOUNT RISK ASSESSMENT',
                    report,
                    0xFFA500
                );
            }

            // High-risk alert
            if (result.riskLevel === 'HIGH') {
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
