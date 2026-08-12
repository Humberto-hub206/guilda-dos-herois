function GuildStatus({ guildData }) {

    return (
        <section className="guild-status">

            <div className="status-card">

                <span>💰</span>

                <div>
                    <small>Ouro</small>
                    <strong>{guildData.gold}</strong>
                </div>

            </div>

            <div className="status-card">

                <span>⚔️</span>

                <div>
                    <small>Missões</small>
                    <strong>{guildData.missions}</strong>
                </div>

            </div>

            <div className="status-card">

                <span>🎒</span>

                <div>
                    <small>Itens</small>
                    <strong>{guildData.inventory.length}</strong>
                </div>

            </div>

        </section>
    );
}

export default GuildStatus;