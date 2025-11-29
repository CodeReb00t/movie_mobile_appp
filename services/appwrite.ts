//track the searches made by the user

import { Client, Databases, ID, Query, TablesDB } from "react-native-appwrite";
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new TablesDB(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
  //if found increment searchCount field
  //if not found create a new record with searchCount as 1

  try {
    const result = await database.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [Query.equal("searchTerm", query)],
    });
    //check if record of that search if stored
    if (result.rows.length > 0) {
      const existingMovie = result.rows[0];
      //update the search count
      await database.updateRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: existingMovie.$id,
        data: {
          searchCount: existingMovie.searchCount + 1,
        },
      });
    } else {
      await database.createRow({
        databaseId: DATABASE_ID,
        tableId: TABLE_ID,
        rowId: ID.unique(),
        data: {
          searchTerm: query,
          searchCount: 1,
          movieId: movie ? movie.id : null,
          poster_url: `https://image.tmdb.org/t/p/w500${movie ? movie.poster_path : ""}`,
        },
      });
    }
  } catch (error) {}
};
