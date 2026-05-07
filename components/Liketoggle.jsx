import { useState } from 'react'

const LikeToggle = () => {
	const [liked, setLiked] = useState(false)

	return (
		<button type="button" onClick={() => setLiked(!liked)}>
			{liked ? '❤️' : '🤍'}
		</button>
	)
}

export default LikeToggle
