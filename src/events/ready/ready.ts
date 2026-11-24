import { startRoleIncomeService } from "@utils/melancholy/roleIncomeService";
import { startVoiceXpService } from "@utils/melancholy/voiceXpService";
import { memberManager } from "@utils/dbTools/mongo/memberManager";
import { BotClient } from "@ctypes/commands";
import { defineEvent } from "@core/events/clientEvent";
import { log } from "@utils/logging/cli_logger";

export const _event = defineEvent("melancholyReady", {
  once: true,

  execute: async (client: BotClient) => {
    startRoleIncomeService(client);
    startVoiceXpService(client);
    // records everyone who used melancholy before the first-use terms prompt, once, so they're never prompted
    void memberManager.startLegacyBackfill();
    log.success(
      `[gray::Logged in as] ${client.user?.tag} [gray::present in] ${
        client.guilds.cache.size
      } guild${client.guilds.cache.size === 1 ? "" : "s"}.`
    );
  },
});
