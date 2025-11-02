import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  FlatList,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
// Make sure you have @expo/vector-icons or react-native-vector-icons installed
import {MaterialCommunityIcons} from '@expo/vector-icons';

// --- TickerBlock Component (For Header) ---
const TickerBlock = ({symbol, price, change, changePercent}: any) => {
  const isNegative = change.startsWith('-');
  const changeString = `${change} (${changePercent})`;
  const colorStyle = isNegative ? styles.negativeText : styles.positiveText;

  return (
    <TouchableOpacity style={styles.tickerItem}>
      <View style={styles.tickerInfo}>
        <Text style={styles.tickerSymbol}>{symbol}</Text>
        <Text style={[styles.tickerPrice, colorStyle]}>{price}</Text>
      </View>
      <Text style={[styles.tickerChange, colorStyle]}>{changeString}</Text>
    </TouchableOpacity>
  );
};

// --- HeaderBar Component (For NIFTY tickers) ---
const HeaderBar = () => {
  return (
    <View style={styles.headerBarContainer}>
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

// --- IPOItem Component (For the list) ---
const IPOItem = ({title, symbol, priceRange, dateRange, status, isSME}: any) => {
  const isClosed = status === 'CLOSED';
  return (
    <View style={styles.ipoItemContainer}>
      {/* Left Side */}
      <View style={styles.ipoItemLeft}>
        <Text style={styles.ipoTitle}>{title}</Text>
        <View style={styles.ipoSymbolContainer}>
          <Text style={styles.ipoSymbol}>{symbol}</Text>
          {isSME && <Text style={styles.smeTag}>SME</Text>}
        </View>
        <Text style={styles.ipoPriceRange}>{priceRange}</Text>
      </View>

      {/* Right Side */}
      <View style={styles.ipoItemRight}>
        <TouchableOpacity
          style={[
            styles.statusButton,
            isClosed ? styles.closedButton : styles.applyButton,
          ]}
          disabled={isClosed}>
          <Text
            style={[
              styles.statusButtonText,
              isClosed ? styles.closedButtonText : styles.applyButtonText,
            ]}>
            {status}
          </Text>
        </TouchableOpacity>
        <Text style={styles.ipoDateRange}>{dateRange}</Text>
      </View>
    </View>
  );
};

// --- EmptyState Component (For Govt & Auctions) ---
const EmptyState = ({message}: any) => (
  <View style={styles.emptyStateContainer}>
    <MaterialCommunityIcons
      name="file-search-outline"
      size={80}
      color="#e0e0e0"
    />
    <Text style={styles.emptyMessage}>{message}</Text>
  </View>
);

// --- IPO Data ---
const ipoListData = [
  {
    title: 'Studds Accessories',
    symbol: 'STUDDS',
    priceRange: '₹557 - ₹585',
    dateRange: '30th Oct - 3rd Nov',
    status: 'Apply',
    isSME: false,
  },
  {
    title: 'Lenskart Solutions',
    symbol: 'LENSKART',
    priceRange: '₹382 - ₹402',
    dateRange: '31st Oct - 4th Nov',
    status: 'Apply',
    isSME: false,
  },
  {
    title: 'Midwest',
    symbol: 'MIDWESTLTD',
    priceRange: '₹1014 - ₹1065',
    dateRange: '15th - 17th Oct',
    status: 'CLOSED',
    isSME: false,
  },
  {
    title: 'Orkla India',
    symbol: 'ORKLAINDIA',
    priceRange: '₹695 - ₹730',
    dateRange: '29th - 31st Oct',
    status: 'CLOSED',
    isSME: false,
  },
  {
    title: 'Jayesh Logistics',
    symbol: 'JAYESH',
    priceRange: '₹116 - ₹122',
    dateRange: '27th - 29th Oct',
    status: 'CLOSED',
    isSME: true,
  },
  {
    title: 'Game Changers Texfab',
    symbol: 'TRADEUNO',
    priceRange: '₹96 - ₹102',
    dateRange: '28th - 30th Oct',
    status: 'CLOSED',
    isSME: true,
  },
  {
    title: 'Safecure Services',
    symbol: 'SAFECURE',
    priceRange: '₹102',
    dateRange: '29th - 31st Oct',
    status: 'CLOSED',
    isSME: true,
  },
];

// --- Main Bids Screen ---
const BidsScreen = () => {
  const [activePrimaryTab, setActivePrimaryTab] = useState('IPO');
  const [activeSecondaryTab, setActiveSecondaryTab] = useState('Ongoing');

  // Function to render content based on selected tabs
  const renderContent = () => {
    switch (activePrimaryTab) {
      case 'IPO':
        // In a real app, you'd filter data based on activeSecondaryTab
        switch (activeSecondaryTab) {
          case 'Ongoing':
            return (
              <FlatList
                data={ipoListData}
                keyExtractor={(item, index) => item.symbol + index}
                renderItem={({item}) => <IPOItem {...item} />}
              />
            );
          case 'Applied':
            return <EmptyState message="You have not applied for any IPOs" />;
          case 'Upcoming':
            return <EmptyState message="No upcoming IPOs" />;
          default:
            return null;
        }
      case 'Govt. securities':
        return <EmptyState message="no securities available for bidding" />;
      case 'Auctions':
        return <EmptyState message="no stock for auctions" />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* NIFTY Ticker Header */}
      <HeaderBar />

      {/* Primary Tab Navigator */}
      <View style={styles.primaryTabContainer}>
        <TouchableOpacity
          style={styles.primaryTabButton}
          onPress={() => setActivePrimaryTab('IPO')}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text
              style={[
                styles.primaryTabText,
                activePrimaryTab === 'IPO' && styles.primaryTabTextActive,
              ]}>
              IPO
            </Text>
            <MaterialCommunityIcons
              name="information-outline"
              size={16}
              color={activePrimaryTab === 'IPO' ? '#3b82f6' : '#9b9b9b'}
              style={{marginLeft: 4}}
            />
          </View>
          {activePrimaryTab === 'IPO' && (
            <View style={styles.primaryTabIndicator} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryTabButton}
          onPress={() => setActivePrimaryTab('Govt. securities')}>
          <Text
            style={[
              styles.primaryTabText,
              activePrimaryTab === 'Govt. securities' &&
                styles.primaryTabTextActive,
            ]}>
            Govt. securities
          </Text>
          {activePrimaryTab === 'Govt. securities' && (
            <View style={styles.primaryTabIndicator} />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.primaryTabButton}
          onPress={() => setActivePrimaryTab('Auctions')}>
          <Text
            style={[
              styles.primaryTabText,
              activePrimaryTab === 'Auctions' && styles.primaryTabTextActive,
            ]}>
            Auctions
          </Text>
          {activePrimaryTab === 'Auctions' && (
            <View style={styles.primaryTabIndicator} />
          )}
        </TouchableOpacity>
      </View>

      {/* Secondary Tab Navigator (IPO only) */}
      {activePrimaryTab === 'IPO' && (
        <View style={styles.secondaryTabContainer}>
          <View style={styles.secondaryTabIcons}>
            <MaterialCommunityIcons name="magnify" size={22} color="#9b9b9b" />
            <MaterialCommunityIcons
              name="tune-variant"
              size={22}
              color="#9b9b9b"
              style={{marginLeft: 16}}
            />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.secondaryTabScrollView}>
            {['Ongoing', 'Applied', 'Upcoming'].map(tab => (
              <TouchableOpacity
                key={tab}
                style={[
                  styles.secondaryTabButton,
                  activeSecondaryTab === tab &&
                    styles.secondaryTabButtonActive,
                ]}
                onPress={() => setActiveSecondaryTab(tab)}>
                <Text
                  style={[
                    styles.secondaryTabText,
                    activeSecondaryTab === tab &&
                      styles.secondaryTabTextActive,
                  ]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Content Area */}
      <View style={styles.contentContainer}>{renderContent()}</View>
    </SafeAreaView>
  );
};

// --- All Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  contentContainer: {
    flex: 1,
  },
  // --- HeaderBar Styles ---
  headerBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    marginRight: 16,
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
    alignSelf: 'flex-start',
    paddingTop: 2,
    marginLeft: 8,
  },
  iconsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: 16,
  },
  negativeText: {
    color: '#ef5350', // Red
  },
  positiveText: {
    color: '#26a69a', // Green
  },

  // --- Primary Tab (IPO/Govt) Styles ---
  primaryTabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  primaryTabButton: {
    paddingVertical: 14,
    marginRight: 24,
    alignItems: 'center',
  },
  primaryTabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  primaryTabTextActive: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  primaryTabIndicator: {
    height: 3,
    backgroundColor: '#3b82f6',
    marginTop: 10,
    borderRadius: 3,
    alignSelf: 'stretch',
  },

  // --- Secondary Tab (Ongoing/Applied) Styles ---
  secondaryTabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fafafa',
  },
  secondaryTabIcons: {
    flexDirection: 'row',
  },
  secondaryTabScrollView: {
    flex: 1,
    marginLeft: 16,
  },
  secondaryTabButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginVertical: 8,
    marginRight: 8,
    borderRadius: 20,
  },
  secondaryTabButtonActive: {
    backgroundColor: '#e0eaff', // Light blue background for active
  },
  secondaryTabText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  secondaryTabTextActive: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },

  // --- IPO Item Styles ---
  ipoItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  ipoItemLeft: {
    flex: 1,
  },
  ipoTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#424242',
  },
  ipoSymbolContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ipoSymbol: {
    fontSize: 13,
    color: '#9b9b9b',
  },
  smeTag: {
    fontSize: 10,
    color: '#9b9b9b',
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
    overflow: 'hidden',
  },
  ipoPriceRange: {
    fontSize: 13,
    color: '#424242',
    marginTop: 12,
  },
  ipoItemRight: {
    alignItems: 'flex-end',
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    minWidth: 90,
    alignItems: 'center',
  },
  applyButton: {
    backgroundColor: '#3b82f6',
  },
  closedButton: {
    backgroundColor: '#f0f0f0',
  },
  statusButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  applyButtonText: {
    color: '#fff',
  },
  closedButtonText: {
    color: '#9b9b9b',
  },
  ipoDateRange: {
    fontSize: 13,
    color: '#9b9b9b',
    marginTop: 12,
  },

  // --- Empty State Styles ---
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  emptyMessage: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
    marginTop: 16,
    textAlign: 'center',
  },
});

export default BidsScreen;