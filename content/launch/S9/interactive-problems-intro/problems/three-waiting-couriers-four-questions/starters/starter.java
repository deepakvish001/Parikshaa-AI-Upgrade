import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N;
    static int[] DOORS = new int[3];

    // Distance from door x to the closest courier. At most 4 calls.
    static int nearest(int x) {
        if (++asked > 4 || x < 1 || x > N) {  // viz: ask
            System.out.println("Too many questions");
            System.exit(0);
        }
        return Math.min(Math.abs(x - DOORS[0]), Math.min(Math.abs(x - DOORS[1]), Math.abs(x - DOORS[2])));
    }

    // Return the three doors in increasing order.
    static int[] findCouriers(int n) {
        // TODO: your code here
        return new int[] {0, 0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        for (int i = 0; i < 3; i++) DOORS[i] = in.nextInt();
        // call findCouriers(N) and print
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
