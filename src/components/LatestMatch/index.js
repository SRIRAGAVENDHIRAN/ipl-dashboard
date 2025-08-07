// Write your code here
import './index.css'

const LatestMatch = props => {
  const {details} = props
  const {
    umpires,
    result,
    motm,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = details

  return (
    <div className="latest-match-card-content">
      <div className="first-card">
        <div className="first-card-content">
          <p className="competing-team-name">{competingTeam}</p>
          <p className="date content-first-card">{date}</p>
          <p className="venue content-first-card">{venue}</p>
          <p className="result content-first-card">{result}</p>
        </div>
        <div className="first-card-image">
          <img
            src={competingTeamLogo}
            alt={`latest match ${competingTeam}`}
            className="competing-team-logo"
          />
        </div>
      </div>
      <hr className="line-break" />
      <div className="second-card">
        <h1 className="innings-title second-card-heading">First Innings</h1>
        <p className="innings-team content-second-card">{firstInnings}</p>
        <h1 className="innings-title second-card-heading">Second Innings</h1>
        <p className="innings-team content-second-card">{secondInnings}</p>
        <h1 className="motm-title second-card-heading">Match of the Match</h1>
        <p className="motm-name content-second-card">{motm}</p>
        <h1 className="umpire-title second-card-heading">Umpires</h1>
        <p className="umpire-name content-second-card">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
