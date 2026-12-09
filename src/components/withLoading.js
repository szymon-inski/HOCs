import {useEffect, useState} from "react";

function withLoading(Component) {
    return function WrappedComponent({params, fetchMethod, ...rest}) {

        const [entity, setEntity] = useState(null)

        useEffect(() => {
            setEntity(null)
            fetchMethod(params)
                .then(res => setEntity(res))
        }, [params])

        return (
            entity ?
            <Component {...rest} data={entity} /> : <p className='center'>Loading...</p>
        )

    }
}

export default withLoading;