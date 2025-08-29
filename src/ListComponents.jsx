export function ListComponents({ data, loading, error }) {
  return (
    <div>
      {!loading && (
        <ul>
          {data?.length > 0 &&
            data?.map((user, index) => {
              return (
                <li key={index}>
                  {user.name} is {user.gender}
                </li>
              );
            })}
          {data?.length == 0 && <div>No item</div>}
        </ul>
      )}
      {loading && <div>Fetching Data</div>}
      {error && <div> An Error Occoured</div>}
    </div>
  );
}
