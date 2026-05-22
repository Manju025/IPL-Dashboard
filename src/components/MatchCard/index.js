// Write your code here
import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails

  return (
    <li className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="match-card-logo"
      />
      <p>{competingTeam}</p>
      <p className="match-result">{result}</p>
      <p className={matchStatus === 'Won' ? 'match-won' : 'match-lost'}>
        {matchStatus}
      </p>
    </li>
  )
}

export default MatchCard
