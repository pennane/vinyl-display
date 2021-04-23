import { signIn, signOut, useSession } from 'next-auth/client'

const SignIn = () => {
    const [session, loading] = useSession()
    return (
        <div className="signin">
            {!session && (
                <>
                    <div className="sign-info">
                        <span className="signed-status not">Ei kirjauduttuna sisään</span>
                    </div>
                    <div className="sign-modify">
                        <button className="signin-button" onClick={() => signIn()}>
                            Kirjaudu sisään
                        </button>
                    </div>
                </>
            )}
            {session && (
                <>
                    <div className="sign-info">
                        <span className="signed-status">
                            Kirjauduttuna käyttäjällä <span className="user-name">{session.user.name}</span>
                        </span>{' '}
                        {session.user.image && <img className="user-image" src={session.user.image}></img>}
                    </div>
                    <div className="sign-modify">
                        {' '}
                        <button className="signin-button" onClick={() => signOut()}>
                            Kirjaudu ulos
                        </button>
                    </div>
                </>
            )}
        </div>
    )
}
export default SignIn
