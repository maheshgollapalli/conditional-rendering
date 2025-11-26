import React from "react";

class Home extends React.Component{
  constructor(){
    super()
    this.state={
      login:false
    }
  }

  login=()=>{
    this.setState({login:true})
  }

  logout=()=>{
    this.setState({login:false})
  }

  render(){
    return(
      <>
        {this.state.login?
        <><p>Login successfull</p><button onClick={this.logout}>Logout</button></>:
        <><p>Please Login</p><button onClick={this.login}>Login</button></>}

      </>
    )
  }
}
export default Home