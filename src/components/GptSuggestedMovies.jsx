import MovieList from "./MovieList";

const GptSuggestedMovies = ({ moviesData, movieNames }) => {
  if (!moviesData?.length) return <div>Loading.....</div>;

  return (
    <div>
      {moviesData.map((tmdbResponse, index) => (
        <MovieList
          key={movieNames[index]}
          heading={movieNames[index]}
          movieResult={tmdbResponse.results}
        />
      ))}
    </div>
  );
};

export default GptSuggestedMovies;
