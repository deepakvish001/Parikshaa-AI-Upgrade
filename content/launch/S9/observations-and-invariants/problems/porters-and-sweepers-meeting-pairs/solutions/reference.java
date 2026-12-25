import java.io.*;
import java.util.*;

public class Main {
    // worker i has type kind[i] ('P' or 'S') and starts at (r[i], c[i]). Return the number of pairs.
    static long meetingPairs(char[] kind, int[] r, int[] c) {
        long[] group = new long[6];
        long porters = 0, sweepers = 0, total = 0;
        for (int i = 0; i < kind.length; i++) {
            int key;
            if (kind[i] == 'P') {
                key = (r[i] + c[i]) % 2;
                total += group[key] + sweepers;
                porters++;
            } else {
                key = 2 + 2 * (r[i] % 2) + c[i] % 2;
                total += group[key] + porters;
                sweepers++;
            }
            group[key]++;  // viz: join
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt();
        int cols = in.nextInt();
        int k = in.nextInt();
        char[] kind = new char[k];
        int[] r = new int[k];
        int[] c = new int[k];
        for (int i = 0; i < k; i++) {
            kind[i] = in.next().charAt(0);
            r[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(meetingPairs(kind, r, c));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
