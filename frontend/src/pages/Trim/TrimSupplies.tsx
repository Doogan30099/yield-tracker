// Trim supplies page 
// this page will track inventory for trim and will have 3 different components. 
// part 1: will be an input from the trim manager/lead that will be an estimate on supplies needed either per job/per day/per person
// part 2: will be an input of actual supplies used per job/day/person
// part 3: the llm will start to build trends and predict inventory that may be needed or is about to run out and will alert the manager/lead



export default function TrimSupplies() {
    return (
      <div>
        <h1>Trim supplies Page</h1>
        <p>
          This page will handle all of the trim inventory and using llm predict upcoming supplies needed in order to maximize
          efficiency.
        </p>
      </div>
    );

}