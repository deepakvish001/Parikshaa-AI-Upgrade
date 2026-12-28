import { lists, morning } from "./jobs";
import JobCard from "./job-card";

export default function Board() {
  return (
    <>
      <div className="tools">
        <form onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="owner">Whose phone?</label>
          <div className="row">
            <input id="owner" autoComplete="off" aria-describedby="form-error" />
            <button type="submit">Add job</button>
          </div>
          <p id="form-error" role="alert"></p>
        </form>
        <div className="last">
          <p id="line" role="status">No phone has been moved yet</p>
          <button type="button" id="undo" disabled>Undo</button>
        </div>
      </div>
      <div className="board">
        {lists.map((list) => {
          const jobs = morning[list.id];
          return (
            <section className="list" id={list.id} key={list.id} aria-labelledby={`${list.id}-title`}>
              <h2 id={`${list.id}-title`}>{list.title}</h2>
              <p className="count">{list.limit === null ? jobs.length : `${jobs.length} of ${list.limit}`}</p>
              <ol className="cards">
                {jobs.map((job) => <JobCard key={job.id} job={job} canSend={list.id !== "ready"} />)}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
