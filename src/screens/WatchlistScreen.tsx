import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
// Assuming you are using @expo/vector-icons
// If not, you might need to run: npm install react-native-vector-icons
// and then import from 'react-native-vector-icons/MaterialCommunityIcons'
import {MaterialCommunityIcons} from '@expo/vector-icons';

// --- New TickerBlock Component ---
/**
 * This component renders a single ticker block (e.g., NIFTY 50)
 * with its symbol, price, and change.
 */
const TickerBlock = ({symbol, price, change, changePercent}: any) => {
  const isNegative = change.startsWith('-');
  const changeString = `${change} (${changePercent})`;
  const colorStyle = isNegative ? styles.negativeText : styles.positiveText;

  return (
    <TouchableOpacity style={styles.tickerItem}>
      {/* Left Side: Symbol and Price */}
      <View style={styles.tickerInfo}>
        <Text style={styles.tickerSymbol}>{symbol}</Text>
        <Text style={[styles.tickerPrice, colorStyle]}>{price}</Text>
      </View>
      {/* Right Side: Change */}
      <Text style={[styles.tickerChange, colorStyle]}>{changeString}</Text>
    </TouchableOpacity>
  );
};

// --- New HeaderBar Component ---
/**
 * This is the main HeaderBar component, which combines the tickers
 * and the icons on the right.
 */
const HeaderBar = () => {
  return (
    // Renamed style 'container' to 'headerBarContainer' to avoid conflict
    <View style={styles.headerBarContainer}>
      {/* Tickers Wrapper */}
      <View style={styles.tickersWrapper}>
        <TickerBlock
          symbol="NIFTY 50"
          price="25,722.10"
          change="-155.75"
          changePercent="-0.60%"
        />
        <TickerBlock
          symbol="NIFTY BANK"
          price="57,776.35"
          change="-254.75"
          changePercent="-0.4"
        />
      </View>

      {/* Icons Wrapper */}
      <View style={styles.iconsWrapper}>
        <MaterialCommunityIcons name="cart-outline" size={24} color="#666" />
        <MaterialCommunityIcons
          name="chevron-down"
          size={28}
          color="#666"
          style={styles.iconSpacing}
        />
      </View>
    </View>
  );
};

// --- StockItem Component ---
// This component displays a single stock in the watchlist
const StockItem = ({symbol, exchange, price, change, changePercent, isPositive}: any) => (
  <View style={styles.stockItemContainer}>
    {/* Left Side: Symbol and Exchange */}
    <View style={styles.stockItemLeft}>
      <Text
        style={[
          styles.stockSymbol,
          isPositive ? styles.positiveText : styles.negativeText,
        ]}>
        {symbol}
      </Text>
      <Text style={styles.stockExchange}>{exchange}</Text>
    </View>

    {/* Right Side: Price and Change */}
    <View style={styles.stockItemRight}>
      <Text
        style={[
          styles.stockPrice,
          isPositive ? styles.positiveText : styles.negativeText,
        ]}>
        {price}
      </Text>
      <View style={styles.changeContainer}>
        <Text
          style={[
            styles.stockChange,
            isPositive ? styles.positiveChangeBG : styles.negativeChangeBG,
          ]}>
          {change} ({changePercent})
        </Text>
      </View>
    </View>
  </View>
);

// --- Main Watchlist Screen ---
const WatchlistScreen = () => {
  const [activeWatchlist, setActiveWatchlist] = useState(1);

  const watchlist1Stocks = [
    {
      symbol: 'HDFCBANK',
      exchange: 'BSE',
      price: '987.65',
      change: '-10.45',
      changePercent: '-1.04%',
      isPositive: false,
    },
    {
      symbol: 'INFY',
      exchange: 'NSE',
      price: '1,482.30',
      change: '-11.50',
      changePercent: '-0.76%',
      isPositive: false,
    },
    {
      symbol: 'TCS',
      exchange: 'BSE',
      price: '3,057.80',
      change: '+22.25',
      changePercent: '+0.73%',
      isPositive: true,
    },
    {
      symbol: 'ONGC',
      exchange: 'NSE',
      price: '255.37',
      change: '+0.84',
      changePercent: '+0.33%',
      isPositive: true,
    },
    {
      symbol: 'HINDUNILVR',
      exchange: 'BSE',
      price: '2,466.65',
      change: '-2.95',
      changePercent: '-0.11%',
      isPositive: false,
    },
    {
      symbol: 'GOLDBEES',
      exchange: 'NSE',
      price: '100.02',
      change: '+0.34',
      changePercent: '+0.34%',
      isPositive: true,
    },
  ];

  // Get the current watchlist data based on activeWatchlist
  const getCurrentWatchlistData = () => {
    if (activeWatchlist === 1) {
      return watchlist1Stocks;
    }
    // All other watchlists (2-7) are empty
    return [];
  };

  return (
    // Use edges=['top'] to only avoid the top status bar
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* --- REPLACED HEADER --- */}
      {/* The old topHeader and IndexTicker are replaced by this single component */}
      <HeaderBar />

      {/* Watchlist Tabs */}
      <View style={styles.tabContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.watchlistTabs}>
          {[1, 2, 3, 4, 5, 6, 7].map(num => (
            <TouchableOpacity
              key={num}
              onPress={() => setActiveWatchlist(num)}
              style={styles.tabButton}>
              <Text
                style={[
                  styles.tabText,
                  activeWatchlist === num && styles.tabTextActive,
                ]}>
                Watchlist {num}
              </Text>
              {activeWatchlist === num && <View style={styles.tabIndicator} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <MaterialCommunityIcons name="magnify" size={22} color="#9b9b9b" />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#9b9b9b"
            style={styles.searchInput}
          />
          <Text style={styles.searchCount}>6/100</Text>
          <MaterialCommunityIcons name="tune-variant" size={22} color="#9b9b9b" />
        </View>
      </View>

      {/* Stock List */}
      <FlatList
        data={getCurrentWatchlistData()}
        keyExtractor={(item, index) => item.symbol + index}
        renderItem={({item}) => <StockItem {...item} />}
        contentContainerStyle={{flexGrow: 1}}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>Nothing here</Text>
            <Text style={styles.emptyDescription}>
              Add stocks to this watchlist
            </Text>
          </View>
        }
      />

      {/* Note: The Bottom Nav was not in your second file,
          I am assuming you want it kept from the first file.
          If not, just delete the <View style={styles.bottomNav}>...</View> block.
      */}
      {/*
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="bookmark" size={24} color="#3b82f6" />
          <Text style={[styles.navText, styles.navTextActive]}>Watchlist</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons
            name="clipboard-text-outline"
            size={24}
            color="#666"
          />
          <Text style={styles.navText}>Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="briefcase-outline" size={24} color="#666" />
          <Text style={styles.navText}>Portfolio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="gavel" size={24} color="#666" />
          <Text style={styles.navText}>Bids</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialCommunityIcons name="account-circle-outline" size={24} color="#666" />
          <Text style={styles.navText}>ZCE799</Text>
        </TouchableOpacity>
      </View>
      */}
    </SafeAreaView>
  );
};

// --- All Styles ---
const styles = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },

  // --- New HeaderBar Styles ---
  headerBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between', // Pushes tickers left, icons right
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tickersWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tickerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 16, // Space between NIFTY 50 and NIFTY BANK
  },
  tickerInfo: {
    flexDirection: 'column',
  },
  tickerSymbol: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#424242',
  },
  tickerPrice: {
    fontSize: 13,
    color: '#424242',
    marginTop: 2,
  },
  tickerChange: {
    fontSize: 12,
    fontWeight: '500',
    alignSelf: 'flex-start', // Aligns with the symbol
    paddingTop: 2,
    marginLeft: 8, // Space between price and change
  },
  iconsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: 16, // Space between cart and chevron
  },

  // --- Watchlist Tab Styles ---
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginBottom: 12,
  },
  watchlistTabs: {
    flexDirection: 'row',
  },
  tabButton: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginHorizontal: 4,
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  tabIndicator: {
    height: 3,
    backgroundColor: '#3b82f6',
    marginTop: 8,
    borderRadius: 3,
  },

  // --- Search Bar Styles ---
  searchContainer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    paddingHorizontal: 12,
    height: 40,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#000000',
  },
  searchCount: {
    fontSize: 13,
    color: '#aaa',
    marginRight: 12,
  },

  // --- Stock Item Styles ---
  stockItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  stockItemLeft: {
    flexDirection: 'column',
  },
  stockSymbol: {
    fontSize: 14,
    fontWeight: '500',
  },
  stockExchange: {
    fontSize: 12,
    color: '#9b9b9b',
    marginTop: 3,
  },
  stockItemRight: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  stockPrice: {
    fontSize: 14,
    fontWeight: '500',
  },
  changeContainer: {
    marginTop: 3,
  },
  stockChange: {
    fontSize: 12,
    color: '#fff',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 3,
    overflow: 'hidden', // Ensures borderRadius is applied
  },

  // --- Common Styles (Colors, etc.) ---
  positiveText: {
    color: '#26a69a', // Green
  },
  negativeText: {
    color: '#ef5350', // Red
  },
  positiveChangeBG: {
    backgroundColor: '#26a69a', // Green
  },
  negativeChangeBG: {
    backgroundColor: '#ef5350', // Red
  },

  // --- Empty State Styles ---
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  
  // --- Bottom Nav Styles (from original file) ---
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  navItem: {
    alignItems: 'center',
    flex: 1,
  },
  navText: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
  },
  navTextActive: {
    color: '#3b82f6',
  },
});

export default WatchlistScreen;