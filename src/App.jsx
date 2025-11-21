import {useEffect, useState} from "react";

function App() {
  const [loading, setLoading] = useState(true); //Loading state
  const [coins, setCoins] = useState([]); //백엔드 데이터 state

    //리액트에서는 데이터를 방아오는 일을 직접적으로 사용하면 안된다
    //화면을 랜더링할때 데이터를 받아오면 화면이 변경되었다는 것을 감지하여 다시 랜더링(실시간 동기화?)

    /*//useEffect?: 화면이 모두 랜더링이 끝난 이후에 대괄호 array안에 있는 값들이 변경 되었을때 useEffect를 사용
     */
    /*useEffect(() => {},[]) 형태가 기본, 배열[]에 아무것도 없다면 화면을 랜더링후 1번만 실행*/


    useEffect(() => {
            //데이터를 불러오는함수 fetch
            //fetch 함수:비동기 함수
            //비동기 함수를 사용할 때 에는 즉시 변수에 저장하지 않고 then을 통해서 가공
            //.then(함수) -> 정상적으로 데이터를 받아오면 함수를 실행
            fetch("https://api.coinpaprika.com/v1/tickers")
            //.json() : 자바스크립트 엔진이 string 변수에 자동으로 붙여주는 메소드
            //.json() : string의 값을 객체나 배열로 변환해주는 기능
            .then((response) => response.json())
            //setCoins에 json을 넣는다
                // 동시에 로딩이 끝나게
            .then((json) => {
                setCoins(json);
                setLoading(false);
            })
    }, []);

  return (
    <>
        <div>
            <h1>The coins</h1>
            {/*3항 연산자 => 조건식 ? 창일 때 실행하는 식: 거짓일때 실행하는 식*/}
            {loading ? <storng>loading</storng>
                :
                <select>
                    {coins.map(
                            (coin, index) => {
                            return <option key={index}>
                                {coin.name} ({coin.symbol}) : {coin.quotes.USD.price} USD
                            </option>
                    }
                    )}
                </select>
            }
        </div>
    </>
  )
}

export default App
