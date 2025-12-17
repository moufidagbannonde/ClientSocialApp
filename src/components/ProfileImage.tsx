interface ProfileImageProps {
    image: string;
    className?: string;
}

const ProfileImage = ({ image, className }: ProfileImageProps) => {
    return (
        <div className={`profileImage ${className}`}><img src={image} alt="profile" /></div>
    )
}

export default ProfileImage