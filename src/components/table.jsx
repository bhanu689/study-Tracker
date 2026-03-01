
export const Table = ({list}) =>{
    return <>
     <table>
    <thead>
        <tr>
          
            <th>No of hrs studied</th>
            <th>Date</th>
            <th>Topics studied</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            {list.map((data)=>(
                <div>
                <td>{data.studyhrs}</td>
                <td>{data.date}</td>
                <td>{data.topics}</td>
                </div>
            ))}
        </tr>
         
    </tbody>
  </table>
    </>
}