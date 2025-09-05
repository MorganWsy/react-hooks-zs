import {Outlet, useNavigation} from 'react-router';
import {Card, Spin, Alert} from 'antd';

export default function Content(){
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
  return (
    <Card> 
      {
        isLoading ? 
          <Spin size='large' tip='loading'>
            <Alert description='loading' type='info' message='加载中' />
          </Spin> : <Outlet />
      }
    </Card>
  );
}