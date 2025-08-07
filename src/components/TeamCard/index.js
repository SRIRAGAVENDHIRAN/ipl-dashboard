import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {team} = props
  const {id, name, teamImageUrl} = team

  return (
    <Link className="team-card-links" to={`/team-matches/${id}`}>
      <li className="team-card-list">
        <img src={teamImageUrl} alt={name} className="team-card-image" />
        <p className="team-card-name">{name}</p>
      </li>
    </Link>
  )
}
export default TeamCard
