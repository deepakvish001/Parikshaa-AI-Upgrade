import java.io.*;
import java.util.*;

public class Main {
    // Ticket i goes from from[i] to to[i]. Return the largest number of return sets.
    static int returnSets(int n, int[] from, int[] to) {
        HashMap<Long, Integer> waiting = new HashMap<>();
        int sets = 0;
        for (int i = 0; i < n; i++) {
            long back = to[i] * 10000000L + from[i];
            if (waiting.getOrDefault(back, 0) > 0) {
                waiting.merge(back, -1, Integer::sum);
                sets++;  // viz: clip
            } else {
                waiting.merge(from[i] * 10000000L + to[i], 1, Integer::sum);  // viz: wait
            }
        }
        return sets;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] from = new int[n], to = new int[n];
        for (int i = 0; i < n; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
        }
        System.out.println(returnSets(n, from, to));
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
