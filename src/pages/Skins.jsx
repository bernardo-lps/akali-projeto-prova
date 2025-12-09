function Skins() {
  return (
    <div className="container">
      <h1>Skins Populares</h1>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center'}}>
        <img src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_9.jpg" alt="KDA Akali" width="300" />
        <img src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_15.jpg" alt="True Damage Akali" width="300" />
        <img src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_32.jpg" alt="Star Guardian Akali" width="300" />
      </div>
    </div>
  );
}

export default Skins;