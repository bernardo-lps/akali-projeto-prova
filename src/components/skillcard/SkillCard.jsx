import styles from './SkillCard.module.css';

// Aqui recebemos as PROPS: tecla, nome e descricao
function SkillCard(props) {
  return (
    <div className={styles.card}>
      <h3 className={styles.tecla}>Tecla: {props.tecla}</h3>
      <h4>{props.nome}</h4>
      <p>{props.descricao}</p>
    </div>
  );
}

export default SkillCard;