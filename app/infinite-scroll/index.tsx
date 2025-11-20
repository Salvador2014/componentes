import FadeInImage from '@/presentation/images/FadeInImage';
import ThemedView from '@/presentation/shared/ThemedView';
import { useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';

const InfiniteScrollScreen = () => {


  const [numbers, setNnumbers] = useState([1, 2, 3, 4, 5, 5]) //6,7,8,9...

  const loadMore = () => {
    const newArray = Array.from({ length: 5 }, (_, i) => numbers.length + i)

    setTimeout(() => {
      setNnumbers([...numbers, ...newArray])
    }, 3000);
  }

  return (
    <ThemedView>
      <FlatList
        data={numbers}
        renderItem={({ item }) => (
          // <ThemedText className='h-[250px]'>{item}</ThemedText>
          <ListItem number={item} />
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.6} //si estoy en el 60% del scroll ya va cargando la data
        ListFooterComponent={() => (
          <View style={{ height: 150, justifyContent: 'center' }}>
            <ActivityIndicator size={40} />
          </View>
        )}
      />
    </ThemedView>
  );
};
export default InfiniteScrollScreen;



interface ListItemProps {
  number: number;
}

const ListItem = ({ number }: ListItemProps) => {
  return (

    <FadeInImage
      uri={`https://picsum.photos/id/${number}/500/400`}
      style={{
        height: 400, width: '100%'
      }}
    />

    // <Image
    //   source={{ uri: `https://picsum.photos/id/${number}/500/400` }}
    //   style={{ height: 400, width: '100%' }}
    // />
  )
}
