const TeamCard = ({ name, img, designation }) => {
  return (
    <div className="flex items-center gap-2 lg:gap-5 break-inside-avoid">
      <img
        src={img}
        alt={name}
        width={10}
        height={10}
        className="w-10 h-10 rounded-full"
      />

      <div>
        <h2 className="font-medium line-clamp-1">{name}</h2>
        <h3 className="text-xs line-clamp-1">{designation}</h3>
      </div>
    </div>
  );
};

export default TeamCard;
