import Cookies from 'js-cookie';

export const getCookie = async (name: any) => {
    let value: string | undefined | any = '';
    try {
        const { cookies } = await import('next/headers');
        //  获取cookie
        const cookieStore = await cookies();
        value = (cookieStore.get(name) || { value: '' }).value;
    } catch (error) {
        console.log('error:', error);
        try {
            //  获取cookie
            value = Cookies.get(name);
            console.log('cookie:', value);
        } catch (error) {
            console.log('error:', error);
        }
    }

    return value;
};
