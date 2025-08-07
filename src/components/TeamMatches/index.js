// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import './index.css'

class TeamMatches extends Component {
  state = {
    id: '',
    latestMatchDetails: [],
    teamBannerUrl: '',
    recentMatchesDetails: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const res = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await res.json()

    const updatedData = {
      teamBanner: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches,
    }

    const updatedLastMatchDetails = {
      umpires: updatedData.latestMatchDetails.umpires,
      result: updatedData.latestMatchDetails.result,
      motm: updatedData.latestMatchDetails.man_of_the_match,
      id: updatedData.latestMatchDetails.id,
      date: updatedData.latestMatchDetails.date,
      venue: updatedData.latestMatchDetails.venue,
      competingTeam: updatedData.latestMatchDetails.competing_team,
      competingTeamLogo: updatedData.latestMatchDetails.competing_team_logo,
      firstInnings: updatedData.latestMatchDetails.first_innings,
      secondInnings: updatedData.latestMatchDetails.second_innings,
      matchStatus: updatedData.latestMatchDetails.match_status,
    }
    const updatedRecentMatches = updatedData.recentMatches.map(each => ({
      result: each.result,
      id: each.id,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      matchStatus: each.match_status,
    }))

    this.setState({
      latestMatchDetails: updatedLastMatchDetails,
      recentMatchesDetails: updatedRecentMatches,
      teamBannerUrl: updatedData.teamBanner,
      id: params.id,
      isLoading: false,
    })
  }

  render() {
    const {
      id,
      teamBannerUrl,
      latestMatchDetails,
      recentMatchesDetails,
      isLoading,
    } = this.state

    return (
      <>
        {isLoading ? (
          <div>
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <div className={`team-matches-container ${id}`}>
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner-image"
            />
            <div className="latest-match-container">
              <h1 className="latest-matches-title">Latest Matches</h1>
              <LatestMatch details={latestMatchDetails} />
              <ul className="recent-match-list">
                {recentMatchesDetails.map(each => (
                  <MatchCard key={each.id} details={each} />
                ))}
              </ul>
            </div>
          </div>
        )}
      </>
    )
  }
}

export default TeamMatches
