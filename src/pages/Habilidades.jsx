import SkillCard from '../components/skillcard/SkillCard';

function Habilidades() {
  return (
    <div className="container">
      <h1>Kit de Habilidades</h1>
      <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center'}}>
        
        {/* Usando PROPS várias vezes */}
        <SkillCard 
          tecla="Q" 
          nome="Golpe dos Cinco Pontos" 
          descricao="Akali joga kunais em um arco, causando dano e lentidão." 
        />
        
        <SkillCard 
          tecla="W" 
          nome="Proteção do Crepúsculo" 
          descricao="Akali solta uma cortina de fumaça e fica invisível." 
        />
        
        <SkillCard 
          tecla="E" 
          nome="Investida Shuriken" 
          descricao="Akali lança uma shuriken e pode avançar até ela." 
        />
        
         <SkillCard 
          tecla="R" 
          nome="Execução Perfeita" 
          descricao="Akali salta sobre inimigos, causando dano mágico massivo." 
        />
        
      </div>
    </div>
  );
}

export default Habilidades;