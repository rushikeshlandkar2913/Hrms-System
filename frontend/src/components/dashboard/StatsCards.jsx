const StatsCard = ({
  title,
  value,
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">

      <h3 className="text-gray-500 mb-2">
        {title}
      </h3>

      <h1 className="text-4xl font-bold">
        {value}
      </h1>

    </div>
  );
};

export default StatsCard;