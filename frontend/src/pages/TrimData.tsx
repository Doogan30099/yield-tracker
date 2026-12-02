//trim data page
//the trim data page will be a 2 part page 
//part 1: is a daily input of each employees output.(inputs will iclude employee name, date,
//  cycle number, strain , amount of plant material processed)
// this will be the top half of the page, where employees input their daily output.
// the data will be stored and used to generate reports and insights in the bottom half of the page.
//part 2: will display aggregated data, trends, and insights based on the input from part 1.
//the page will likely include forms for input and tables or charts for displaying aggregated data.
// most of the aggregated data will be run thorugh the on-board llm to generate insights and trends.
// these trends will be compared to the historical data and benchmarks to identify patterns and areas for improvement.
// on the back end the data will be compared with aggregated data from cultivation to provide insights into overall operational efficiency and yield optimization.

export default function TrimData() {
  return (
    <div>
      <h1>Trim Data Page</h1>
      <p>This page will handle daily input of employee output and display aggregated data and insights.</p>
    </div>
  )
}
