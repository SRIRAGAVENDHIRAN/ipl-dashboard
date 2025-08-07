import './index.css'

const MatchCard = props => {
  const {details} = props
  const {id, competingTeam, competingTeamLogo, result, matchStatus} = details

  const resultClassName = matchStatus === 'Lost' ? 'lose' : 'win'

  return (
    <li className="recent-match-card" key={id}>
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="recent-match-card-image"
      />
      <p className="recent-match-content">{competingTeam}</p>
      <p className="recent-match-content">{result}</p>
      <p className={`recent-match-content ${resultClassName}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
