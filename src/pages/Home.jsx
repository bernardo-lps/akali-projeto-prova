function Home() {
  return (
    <div className="container">
      <h1>Bem-vindo ao mundo da Akali</h1>
      
      <img 
        src="https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_0.jpg" 
        alt="Akali Base" 
        style={{width: '100%', maxWidth: '600px', borderRadius: '10px', marginTop: '20px'}}
      />
      <p style={{marginTop: '20px'}}>
        Assassina Renegada. Akali age sozinha e ataca seus inimigos com precisão mortal.
      </p>
    </div>
  );
}

export default Home;